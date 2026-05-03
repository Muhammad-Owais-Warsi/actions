import express from "express";
import cors from "cors";
import { ActionRegistry } from "./registry";

const app = express();
app.use(cors());
app.use(express.json());

const actions = new ActionRegistry();

actions.register({
    id: "send_message",
    name: "Send a Message",
    description: "Sends a text message to the server console",
    path: "/action",
    method: "POST",
    schema: { message: "string" },
});

app.get("/.well-known/actions.json", (req, res) => {
    res.json(actions.serveConfig());
});

app.get("/", (req, res) => {
    res.json({
        message: "this action protocol",
    });
});

app.post("/action", (req, res) => {
    const message = req.body.message;
    res.json({
        message: message,
    });
});

app.listen(3000, () => {
    console.log("server running");
});
