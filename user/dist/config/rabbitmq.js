import amql from "amqplib";
let channel;
export const connectRabbitMQ = async () => {
    try {
        const connection = await amql.connect({
            protocol: "amqp",
            hostname: process.env.Rabbitmq_Host,
            port: 5672,
            username: process.env.Rabbitmq_Username,
            password: process.env.Rabbitmq_Password,
        });
        channel = await connection.createChannel();
        // ✅ Register queues when RabbitMQ connects (Fixes: queue not found / not registered)
        await channel.assertQueue("otp_email", { durable: true });
        await channel.assertQueue("chat_message", { durable: true });
        console.log("✅ connected to rabbitmq and queues registered");
    }
    catch (error) {
        console.log("Failed to connect to rabbitmq", error);
    }
};
export const publishToQueue = async (queueName, message) => {
    if (!channel) {
        console.log("Rabbitmq channel is not initalized");
        return;
    }
    // ✅ Optional safety — keeps your original logic
    await channel.assertQueue(queueName, { durable: true });
    channel.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), {
        persistent: true,
    });
};
