const{MongoClient}=require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');
client.connect()
.then(()=>{
    console.log('connected to mongoDB')
})
.catch(()=>{
    console.log(' error connecting to mongoDB')
})

.finally(()=>{
    client.close();
});
async function run() {
    try{
        await client.connect();
        console.log('connected to mongoDB');
        // const db= client.db('test');
        // const saeed=db.collection('saeed');
        // const result=await saeed.insertOne({name:'abdi',age:35,depatrments:'computer sceince',year:7})
        // console.log('inserted document with _id:',result.insertedId);
       
       
       
        const db= client.db('test');
        const saeed=db.collection('saeed');
        const insertManyResult = await saeed.insertMany([
      { name: 'Amiin', age: 26, department: 'cybersecurity', year: 3 },
      { name: 'Ahmed', age: 35, department: 'Software Engineering', year: 4 },
      { name: 'khalid', age: 27, department: 'Information Technology', year: 2},
    ]);
    

     
    // const updateManyResult = await saeed.updateMany(
    //   {},{ $set: { status:'active' } }
    // );
    // console.log('Updated many documents:', updateManyResult.modifiedCount);

 
    



    // const deleteOneResult = await saeed.deleteOne({ name: 'anab' });
    // console.log('Deleted one document:', deleteOneResult.deletedCount);

 
    

    // const deleteManyResult = await saeed.deleteMany({ year: { $gte: 5 } });
    // console.log('Deleted many documents:', deleteManyResult.deletedCount);

   
    

    
    

    }
    catch(err){
        console.error('error connecting to mongoDB')
    }
    finally{
        await client.close();
    }
}
run();