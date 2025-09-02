const Comment = require("../models/Comment");
const permissions = require("../src/utils/permissions");




//readers
exports.SubmitComment = async (req,res) => {
    try{
        const comment = Comment.create({
            postId: req.postId,
            author: req.user,
            text: req.text,
            status: "pending"
            })
        
           res.status(201).json(comment);

    } catch (err){
         res.status(500).json({ message: "Error creating comment"});
    }
}

//Editors & admins only
exports.approveComment = async (req,res) => {
    try{
        const comment = await Comment.findById(req.params.id);
        if (! comment ) return res.status(404).json({ message: "Comment not found"});

        if( !permissions.canApproveComment(req.user))
            return res.status(403).json({ message: "Only admins and editors can approve a comment"})

    } catch (err){
        console.log("Erorr:" + err)
        res.status(500).json({ message: "Server Erorr"})
        
    }
}




//Everybody
exports.viewComments = async (req,res) => {
    try{

    } catch (err){
        
    }
}