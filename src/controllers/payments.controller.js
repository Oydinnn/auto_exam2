import pool from "../db/config.js";

// GET ALL PAYMENTS
const GET = async (req, res) => {
  try {

    const payments = await pool.query("SELECT * FROM payments");
    
    res.status(200).json({
      status: 200,
      data: payments.rows
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message
    });
  }
};

// POST PAYMENTS
const POST = async(req, res)=>{
  try {
    const { order_id, amount} = req.body;

    if(!order_id){
      return res.status(400).json({
        status: 400,
        message: 'order_id majburiy'
      })
    }
    
    if(!amount){
      return res.status(400).json({
        status: 400,
        message: 'amount majburiy'
      })
    }

    await pool.query("insert into payments(order_id, amount) values($1, $2)", 
    [ order_id, amount])

    res.status(201).json({
    status: 201,
    message: 'payment created'
  })
  } catch (error) {
      res.status(500).json({
      status: 500,
      message: error.message
    })
  }
}

export default {
  GET,
  POST,
}