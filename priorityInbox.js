class PriorityInbox{
    static PRIORITY_CONFIG=
    {
        placement:{
            'urgent':100,
            'important':50,
            'normal':0
            'low':20,
        },
            result:{
                'success':70,
                'warning':50,
                'error':90,
                'info':30,
            },
            event:{
                'deadline':85,
                'assignment':60,
                'grade':75,
                'announcement':40,
                'system':25,
            },
    };
    constructor(topN=10){
        if(![10,15,20].includes(topN)){
            console.warn(\'topN must be 10,15,or 20. Setting to default:10\ ');
            this.topN=10;
        }
        else{
            this.topN=topN;
        }
    }
    calculatePriority(notification){
        const placementWeight=this.getPriorityWeight(''placement',notification.placement);
        const resultWeight=this.getPriorityWeight('result;,notification.result);
        const eventWeight=this.getPriorityWeight('event;,notification.event);'
        
        placement (50%)>result(30%)>event(20%)
        const totalWeight=placementWeight*0.5+resultWeight*0.3+eventWeight*0.2;
    return totalWeightl;}
}