const express= require('express')
const router= new express.Router()

let users=[
    {id:1, nome: "Thiago Xavier", idade:40},
    {id:2, nome: "Maria Aparecida", idade:36},


]
//endpoint 
router.get("/", (req, res, next)=> {
    try{

    res.status(200).send({
        sucess:true,
        message:"usuarios encontrados",
        data:users,
        total: users.length

    })    
    }catch(error){
        //Status code 500 - indicada error interno
        res.status(500).json(
        {
            success:false,
            message: "Error interno",
            error: error.message
        }
        )
    }
    
});
//post
router.post('/', (req, res, next)=> {
    try{
        const {nome, idade}= req.body

        if(!nome || !idade){
            //Status code 400: bad request
            return res.status(400).json({
                sucess:false,
                message:"Favor enviar os campos: nome e idade"
            })
        }

        const newId= users.length +1 ;

        const newUser={
            id:newId,
            nome,
            idade
        }
        users.push(newUser)

        //status code 201: created
        res.status(201).json({
            success: true,
            message: "Criando com sucesso",
            data:newId,
        })


    }catch(error){
        res.status(500).json({
            success:false,
            message:"ocorreu um erro na criação de usuario"
        })
    }
})

router.put('/:id', (req, res,next) => {
    const id=parseInt(req.params.id);
            if(!nome || !idade){
            //Status code 400: bad request
            return res.status(400).json({
                sucess:false,
                message:"Favor enviar os campos: nome e idade"
            });
        }
        const userFind= users.findIndex(u=> u.id==id)

        if(userFind === -1){
            return res.status(404).json({
                sucess:false,
                message: "usuário não encontrado!"
            })
        }
  users[userFind] ={
    id,
    nome,
    idade
  }      
  res.status(200).json({
    sucess:true,
    message:"usuarios atualizado"
  })

});

module.exports= router;

