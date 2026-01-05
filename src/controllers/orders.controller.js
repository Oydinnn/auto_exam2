import pool from "../db/config.js";

// GET ALL ORDERS & GET BY QUERY
const GET = async (req, res) => {
  try {
    const { car_id, customer_id, start_date, end_date, month_count, payment_date } = req.query;

    let query = "SELECT id, car_id, customer_id, start_date, end_date, month_count, payment_date  FROM orders WHERE 1=1";
    const values = [];

    if (car_id) {
      values.push(car_id);
      query += ` AND car_id = $${values.length}`;
    }

    if (customer_id) {
      values.push(customer_id);
      query += ` AND customer_id = $${values.length}`;
    }

    if (start_date) {
      values.push(start_date);
      query += ` AND start_date = $${values.length}`;
    }

    if (end_date) {
      values.push(end_date);
      query += ` AND end_date = $${values.length}`;
    }

    if (month_count) {
      values.push(month_count);
      query += ` AND month_count = $${values.length}`;
    }

    if (payment_date) {
      values.push(payment_date);
      query += ` AND payment_date = $${values.length}`;
    }

    const orders = await pool.query(query, values);
    
    res.status(200).json({
      status: 200,
      data: orders.rows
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
    let order = await pool.query(`SELECT * FROM orders WHERE id = ${id}`)

    res.status(200).json({
      status: 200,
      message: order.rows
    })
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
}
// POST ORDER
const POST = async(req, res)=>{
  try {
    const {car_id, customer_id, end_date, month_count, payment_date} = req.body;

    if(!car_id){
      return res.status(400).json({
        status: 400,
        message: 'car_id majburiy'
      })
    }
    if(!customer_id){
      return res.status(400).json({
        status: 400,
        message: 'customer_id majburiy'
      })
    }
    if(!end_date){
      return res.status(400).json({
        status: 400,
        message: 'end_date majburiy'
      })
    }
    if(!month_count){
      return res.status(400).json({
        status: 400,
        message: 'month_count majburiy'
      })
    }

    if(!payment_date){
      return res.status(400).json({
        status: 400,
        message: 'payment_date majburiy'
      })
    }

    await pool.query("insert into orders( car_id, customer_id, end_date, month_count, payment_date) values($1, $2, $3, $4, $5)", 
    [ car_id, customer_id, end_date, month_count, payment_date])

    res.status(201).json({
    status: 201,
    message: 'order created'
  })
  } catch (error) {
      res.status(500).json({
      status: 500,
      message: error.message
    })
  }
}
// UPDATE ORDER
const PUT = async(req, res)=>{
  try {
    const {id} = req.params
    const{car_id, customer_id, start_date, end_date, month_count, payment_date} = req.body

    if(!car_id && !customer_id && ! start_date && !end_date && !month_count  && !payment_date){
      return res.status(400).json({
        status: 400,
        message: 'update qilish uchun hech bulmaganda bitta field qushilishi kerak'
      })
    }

    let query = 'UPDATE orders SET'
    let values = []
    let count = 1

    if(car_id){
      query += ` car_id =$${count},`
      values.push(car_id)
      count++
    }
    if(customer_id){
      query += ` customer_id = $${count},`
      values.push(customer_id)
      count++
    }
    if(start_date){
      query += ` start_date = $${count},`
      values.push(start_date)
      count++
    }
    if(end_date){
      query += ` end_date =$${count},`
      values.push(end_date)
      count++
    }
    if(month_count){
      query += ` month_count = $${count},`
      values.push(month_count)
      count++
    }
    if(payment_date){
      query += ` payment_date = $${count},`
      values.push(payment_date)
      count++
    }
    query = query.slice(0, -1)
    query += ` WHERE id = $${count} RETURNING id, car_id, customer_id, start_date, end_date, month_count, payment_date`
    values.push(+id)
    const result = await pool.query(query, values)

    if(result.rowCount === 0){
      return res.status(404).json({
        status: 404,
        message: 'order not founded'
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
    const car = await pool.query(`DELETE FROM orders WHERE id = ${id}`)

    return res.status(201).json({
      status: 201,
      message: (await (pool.query("select * from orders"))).rows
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