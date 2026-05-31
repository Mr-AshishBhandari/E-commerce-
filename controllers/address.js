import {getAddress,postAddress} from '../services/address.js'

import {validateAddress} from '../validators/address.js'

import {findUserById} from '../services/user.js'

export const getUserAddress =async (req,res)=>{
    const address = await getAddress(req.params.userId)
    if(!address) return res.status(404).send({message:"Address not found"})

    return res.status(200).send(address)
}

export const postUserAddress = async (req ,res)=>{
    const user =  await findUserById(req.params.userId)
    if(!user) return res.status(404).send({message:'User not found'})

    const {error, value} = validateAddress(req.body);
    if(error) return res.status(400).send(error.details[0].message);

    const address =  await postAddress(req.param.userId,value)

    return res.status(201).send(address)

}