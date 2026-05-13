const { MongoClient } = require('mongodb');

// Create instance of MongoClient for mongodb
const client = new MongoClient('mongodb://127.0.0.1:27017/nodemongo');

// Connect to database
client.connect()
    .then(() => {
    //    console.log('Connected Successfully & Database Created!');
    //    client.close();
    const dbo = client.db('nodemongo');

    //    return dbo.createCollection('customers');

  /*   const custData = {
            name: 'Westcliff',
            address: 'Irvine, CA'
        };

        return dbo.collection('customers').insertOne(custData); */

    }) 
    .then(() => {
    //    console.log('Collection created');
    //      console.log('1 document inserted');
           console.log('Connected Successfully');

        // Select database
        const dbo = client.db('nodemongo');

        // Multiple records to insert
    /*    const custData = [
            { name: 'John', address: 'Highway 71' },
            { name: 'Peter', address: 'Lowstreet 4' },
            { name: 'Amy', address: 'Apple st 652' },
            { name: 'Hannah', address: 'Mountain 21' },
            { name: 'Michael', address: 'Valley 345' },
            { name: 'Sandy', address: 'Ocean blvd 2' },
            { name: 'Betty', address: 'Green Grass 1' },
            { name: 'Richard', address: 'Sky st 331' },
            { name: 'Susan', address: 'One way 98' },
            { name: 'Vicky', address: 'Yellow Garden 2' },
            { name: 'Ben', address: 'Park Lane 38' },
            { name: 'William', address: 'Central st 954' },
            { name: 'Chuck', address: 'Main Road 989' },
            { name: 'Viola', address: 'Sideway 1633' }
        ];

        // Insert multiple documents
        return dbo.collection('customers').insertMany(custData); */
        // Find one document
    //    return dbo.collection('customers').findOne({});
          // Search query
 /*       const query = { address: 'Park Lane 38' };

        // Find matching documents
        return dbo.collection('customers')
            .find(query)
            .toArray(); */

         // Sort ascending by name
    /*    const mysort = { name: 1 };

        // Find and sort documents
        return dbo.collection('customers')
            .find()
            .sort(mysort)
            .toArray(); */

        // Delete query
    /*    const myquery = { address: 'Mountain 21' };

        // Delete one document
        return dbo.collection('customers')
            .deleteOne(myquery);

    })
    .then((result) => {

        console.log(
            '${result.deletedCount} document deleted'
        ); */
 
 /*   .then((items) => {

        console.log('Successfully found ${items.length} documents.' );

        console.log(items);
  //  .then((result) => {

    //    console.log(result.name);
        //    'Number of documents inserted: ' +
        //   Object.keys(result.insertedIds).length */

        // Query to find document
        const myquery = {
            address: 'Valley 345'
        };

        // Updated values
        const newvalues = {
            $set: {
                name: 'Mickey',
                address: 'Canyon 123'
            }
        };

        // Update one document
        return dbo.collection('customers')
            .updateOne(myquery, newvalues);

    })
    .then((result) => {

        console.log(
            '${result.modifiedCount} document updated'
        );


        client.close();
})
    .catch(error => {
        console.log('Failed to connect', error);
        client.close();
    });