import pool from "../db/config.js";

// GET ALL CUSTOMERS & GET BY QUERY
const GET = async (req, res) => {
  try {
    const { full_name, age, contact } = req.query;

    let query = "SELECT id, full_name, age, contact FROM customers WHERE 1=1";
    const values = [];

    if (full_name) {
      values.push(`%${full_name}%`);
      query += ` AND full_name ILIKE $${values.length}`;
    }

    if (age) {
      values.push(age);
      query += ` AND age = $${values.length}`;
    }

    if (contact) {
      values.push(contact);
      query += ` AND contact = $${values.length}`;
    }

    const customers = await pool.query(query, values);
    
    res.status(200).json({
      status: 200,
      data: customers.rows
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};
// GET BY ID
const GET_BY_ID = async (req, res) => {
  try {
    const { id } = req.params
    let customer = await pool.query(`SELECT * FROM customers WHERE id = ${id}`)

    res.status(200).json({
      status: 200,
      message: customer.rows
    })
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
}
// POST CUSTOMER
const POST = async(req, res)=>{
  try {
    const { full_name, age, contact} = req.body;

    if(!full_name){
      return res.status(400).json({
        status: 400,
        message: 'full_name majburiy'
      })
    }
    if(!age){
      return res.status(400).json({
        status: 400,
        message: 'age majburiy'
      })
    }
    if(!contact){
      return res.status(400).json({
        status: 400,
        message: 'contact majburiy'
      })
    }

    await pool.query("insert into customers( full_name, age, contact) values($1, $2, $3)", 
    [ full_name, age, contact])

    res.status(201).json({
    status: 201,
    message: 'customer created'
  })
  } catch (error) {
      res.status(500).json({
      status: 500,
      message: error.message
    })
  }
}
// UPDATE CUSTOMER
const PUT = async(req, res)=>{
  try {
    const {id} = req.params
    const{full_name, age, contact} = req.body

    if(!full_name && !age && !contact){
      return res.status(400).json({
        status: 400,
        message: 'update qilish uchun hech bulmaganda bitta field qushilishi kerak'
      })
    }

    let query = 'UPDATE customers SET'
    let values = []
    let count = 1

    if(full_name){
      query += ` full_name =$${count},`
      values.push(full_name)
      count++
    }
    if(age){
      query += ` age = $${count},`
      values.push(age)
      count++
    }
    if(contact){
      query += ` contact =$${count},`
      values.push(contact)
      count++
    }

    query = query.slice(0, -1)
    query += ` WHERE id = $${count} RETURNING id, full_name, age, contact`
    values.push(+id)
    const result = await pool.query(query, values)

    if(result.rowCount === 0){
      return res.status(404).json({
        status: 404,
        message: 'customer not founded'
      })
    }
    return res.status(200).json({
      status: 200,
      data: result.rows[0]
    })
    
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: error.message
    })
  }
}

const DELETE = async(req, res) =>{
  try {
    const { id } = req.params
    const customer = await pool.query(`DELETE FROM customers WHERE id = ${id}`)

    return res.status(201).json({
      status: 201,
      message: (await (pool.query("select * from customers"))).rows
    })
    
  } catch (error) {
    return res.status(404).json({
      status: 400,
      message:  error.message
    })
  }
}

export default {
  GET,
  GET_BY_ID,
  POST,
  PUT,
  DELETE
}