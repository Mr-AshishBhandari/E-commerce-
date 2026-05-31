
export const isAdminUser = (req,res,next)=>{
    const user = req.user;
    if(!user) return res.status(401).send("Access denied.");
    
    if(user.role !== 'admin') return  res.status(403).send("Access denied.");

    next();
}