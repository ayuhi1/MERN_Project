import group  from '../Model/Group.js';

const GroupDao = {
    createGroup: async(data)=> {
        const NewGroup = new group(data);
        return await NewGroup.save();
    },

    updateGroup: async(data)=>{
        const {groupId,name,description, thumbnail, paymentStatus } =data;

        return await group.findByIdAndUpdate(groupId, {
            name, description, thumbnail, paymentStatus,}, 
            {new:true});
        },

    addMember: async(groupId, ...membersEmails)=>{
        return await group.findByIdAndUpdate(groupId,{
            $addToSet: {$memberEmail : {$each: membersEmails}}
        })
    },

    removeMember: async({groupId, member})=>{
        return await group.findByIdAndUpdate(groupId,
            {$pull : {memberEmail:member}},
            {new:true}
        );
    },

    getGroupByEmail: async(email)=>{
        return await group.find({memberEmail:email});
    },

    getGroupByStatus: async(status)=>{
        return await group.find({
            "paymentStatus.isPaid" : status,
        })
    },

    getAuditLog: async()=>{

    },

    };
export default GroupDao;
