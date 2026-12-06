import { Db, MongoClient, WithId } from "mongodb";

type ISequence = WithId<Document> & {
  description: string;
  value: number;
};

// return await MongoClient.connect(`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.cwxr3dv.mongodb.net/${process.env.DB_NAME}`);

export async function dbConnect() {
  const uri = process.env.MONGODB_URI || `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.cwxr3dv.mongodb.net/${process.env.DB_NAME}`;
  const dbName = process.env.DB_NAME || "fitness-protocol-db";
  const parsedUri = new URL(uri);

  if (parsedUri.pathname === "/" || parsedUri.pathname === "") {
    parsedUri.pathname = `/${dbName}`;
  }

  return await MongoClient.connect(parsedUri.toString());
}

export async function getId(description: string, db: Db) {
  const sequenceCollection = db.collection("sequence");
  const sequence = (await sequenceCollection.findOne({ description })) as ISequence;

  if (!sequence) {
    await sequenceCollection.insertOne({
      description,
      value: 1,
    });
  } else {
    const sequenceValue = Number(sequence.value) + 1;

    await sequenceCollection.updateOne(
      { description },
      {
        $set: {
          value: sequenceValue,
        },
      }
    );
  }

  const newSequence: number = sequence.value;

  return newSequence;
}
