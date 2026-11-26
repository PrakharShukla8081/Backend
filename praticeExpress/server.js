const express = require('express')

const app = express()

/* - GET /api/company
{
  "success": true,
  "company": "Beno Support Technologies",
  "message": "Company details fetched successfully"
}

*/


app.get('api/company', (req,res)=>{
    res.status(200).json({
         "success": true,
         "company": "Beno Support Technologies",
         "message": "Company details fetched successfully"

    })
})



app.get('/api/employees/:id',(req, res)=>{
    console.log(req.params.id);
    
})



app.get('/api/employees/:department=IT',(req, res)=>{
    console.log(req.query.department);
    
})



app.listen(8000, ()=>{
    console.log("Server is running on port no 8000");
    
})


