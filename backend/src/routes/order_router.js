import {Router} from "express";

const router = Router();

const orders = [
    {
        order:1,
        name:"John Doe",
        age:30,
        mobile_number:"1234567890"
    }, 
    {
        order:2,
        name:"Jane Smith",
        age:25,
        mobile_number:"0987654321"
    },
    {
        order:3,
        name:"Alice Johnson",
        age:28,
        mobile_number:"5555555555"
    }
]

router.get("/info/:order_id", (req, res) => {
    const order = orders.find(o => o.order === parseInt(req.params.order_id));
    if (!order) {
        return res.status(404).json({message: "Order not found"});
    }
    return res.json(order);
});

export  {router};