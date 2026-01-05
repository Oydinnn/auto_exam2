import pool from "../db/config.js";

// GET ALL CARS & GET BY QUERY
const GET = async (req, res) => {
  try {
    const { name, price, color, year } = req.query;

    let query = "SELECT id, name, price, color, year FROM cars WHERE 1=1";
    const values = [];

    if (name) {
      values.push(`%${name}%`);
      query += ` AND name ILIKE $${values.length}`;
    }

    if (price) {
      values.push(price);
      query += ` AND price = $${values.length}`;
    }

    if (color) {
      values.push(color);
      query += ` AND color = $${values.length}`;
    }

    if (year) {
      values.push(year);
      query += ` AND year ILIKE $${values.length}`;
    }

    const cars = await pool.query(query, values);
    
    res.status(200).json({
      status: 200,
      data: cars.rows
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
    let car = await pool.query(`SELECT * FROM cars WHERE id = ${id}`)

    res.status(200).json({
      status: 200,
      message: car.rows
    })
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
}
// POST CAR
const POST = async(req, res)=>{
  try {
    const { name, price, color, year} = req.body;

    if(!name){
      return res.status(400).json({
        status: 400,
        message: 'name majburiy'
      })
    }
    if(!price){
      return res.status(400).json({
        status: 400,
        message: 'price majburiy'
      })
    }
    if(!color){
      return res.status(400).json({
        status: 400,
        message: 'color majburiy'
      })
    }
    if(!year){
      return res.status(400).json({
        status: 400,
        message: 'year majburiy'
      })
    }

    await pool.query("insert into cars( name, price, color, year) values($1, $2, $3, $4)", 
    [ name, price, color, year])

    res.status(201).json({
    status: 201,
    message: 'car created'
  })
  } catch (error) {
      res.status(500).json({
      status: 500,
      message: error.message
    })
  }
}
// UPDATE CAR
const PUT = async(req, res)=>{
  try {
    const {id} = req.params
    const{name, price, color, year} = req.body

    if(!name && !price && !color && !year){
      return res.status(400).json({
        status: 400,
        message: 'update qilish uchun hech bulmaganda bitta field qushilishi kerak'
      })
    }

    let query = 'UPDATE cars SET'
    let values = []
    let count = 1

    if(name){
      query += ` name =$${count},`
      values.push(name)
      count++
    }
    if(price){
      query += ` price = $${count},`
      values.push(price)
      count++
    }
    if(color){
      query += ` color =$${count},`
      values.push(color)
      count++
    }
    if(year){
      query += ` year = $${count},`
      values.push(year)
      count++
    }
    query = query.slice(0, -1)
    query += ` WHERE id = $${count} RETURNING id, name, price, color, year`
    values.push(+id)
    const result = await pool.query(query, values)

    if(result.rowCount === 0){
      return res.status(404).json({
        status: 404,
        message: 'car not founded'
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
    const car = await pool.query(`DELETE FROM cars WHERE id = ${id}`)

    return res.status(201).json({
      status: 201,
      message: (await (pool.query("select * from cars"))).rows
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