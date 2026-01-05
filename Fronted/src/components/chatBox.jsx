// import React, { useState } from "react";
// import axios from "axios";

// export default function Chatbot() {
//   const [input, setInput] = useState("");
//   const [messages, setMessages] = useState([]);

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     // User ka message add karo
//     setMessages(prev => [...prev, { sender: "user", text: input }]);

//     const res = await axios.post("http://localhost:8000/users/openAi", { message: input });
//     const botReply = res.data.reply;

//     // Bot ka reply add karo
//     setMessages(prev => [...prev, { sender: "bot", text: botReply }]);
//     setInput("");
//   };

//   return (
//     <div style={{ maxWidth: "500px", margin: "auto", padding: "20px", border: "1px solid #ccc" }}>
//       <h2>AI Health ChatBot</h2>
//       <div style={{ minHeight: "300px", border: "1px solid #ddd", padding: "10px", marginBottom: "10px" }}>
//         {messages.map((msg, i) => (
//           <p key={i} style={{ textAlign: msg.sender === "user" ? "right" : "left" }}>
//             <b>{msg.sender}:</b> {msg.text}
//           </p>
//         ))}
//       </div>
//       <input
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         placeholder="Type your health query..."
//         style={{ width: "80%", padding: "8px" }}
//       />
//       <button onClick={sendMessage} style={{ width: "18%", padding: "8px" }}>Send</button>
//     </div>
//   );
// }
