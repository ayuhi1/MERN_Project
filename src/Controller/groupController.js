import GroupDao from "../Dao/groupDao.js";
const groupController = {

    create: async (req,res)=>{
        try{
        const user= req.user;
        const adminEmail=user.email;
        const{ name,description,memberEmail,thumbnail}=req.body;  

        let allMember = [adminEmail];  
        if(memberEmail && Array.isArray(memberEmail)){
            allMember = [...new Set([...allMember, ...memberEmail])];
        }

        const NewGroup = await GroupDao.createGroup({
            name,
             description, 
             adminEmail:adminEmail,
             memberEmail:allMember,
             thumbnail,
            paymentStatus: {
                amount: 0,
                currency: 'INR',
                date: Date.now(),
                isPaid: false
            }
        });
        res.status(200).json({
            message: 'Group created',
            groupId: NewGroup._id
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
    },
    update:async (req,res)=>{
        try{
        const {groupId}=req.params;
        const {name,description,thumbnail, paymentStatus}=req.body;
        const updateGroup = await GroupDao.updateGroup({
            groupId,
            name,
            description,
            thumbnail,
            paymentStatus,
        })

        if(!updateGroup){
            return res.status(400).json({
                message: "Group not found"
            })
        }

        return res.status(201).json({
            message:"Successfully Updated",
            group:updateGroup,
        })
        }
        catch(error){
            console.log(error);
            return res.status(500).json({
            message: " Internal Server Error"
            })
        }
    },
    addMember: async(req,res)=>{
        try{
        const {groupId} = req.params;
        const {memberEmail}= req.body;

        if(!groupId){
            return res.status(400).json({
                message: 'GroupId is not correct'
            })
        }
        if(!memberEmail){
            return res.status(400).json({
                message: 'Member mail is missing'
            })
        }

        const NewGroup = await GroupDao.addMember({
            groupId,
            memberEmail,
        })

        if(!NewGroup){
            return res.status(404).json({
                message: "Group not found",
            })
        }
        return res.status(200).json({
            message: "Updated successfully",
            group:NewGroup,
        })
        }
        catch(err){
            console.log(err);
            res.status(500).json({
                message: "Internal Server Error"
            })
        }
    },

    remove: async(req,res)=>{
        try{
        const {groupId} = req.params;
        const {memberEmail} = req.body;

        if(!memberEmail){
            return res.status(400).json({
                message: "Provide valid Member Email"
            })
        }

        const NewGroup = await GroupDao.removeMember({
            groupId,
            memberEmail,
        })

        if(!NewGroup){
            return res.status(404).json({
                message: "Group not found",
            })
        }

        return res.status(200).json({
            message: "Member Removed Successfully",
            group: NewGroup,
        })
    }
    catch(error){
        console.log(error);
        res.status(500).json({
            message: "Internal Server error"
        })
    }
    },

    groupByEmail: async(req,res)=>{
         const {groupId} = req.params;
        const {memberEmail} = req.body;
        
    },

    groupByStatus: async(req,res)=>{

    },

}
export default groupController;