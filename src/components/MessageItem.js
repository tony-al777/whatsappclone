import React from "react";
import './MessageItem.css';

export default ({data, user}) => {
    return(
        <div 
        style={{justifyContent: user.id === data.author ? 'flex-end' : 'flex-start'}}
        className="messageLine"
        >
            <div 
            className="messageItem"
            style={{
                backgroundColor:user.id === data.author ? '#dcf8c6' : '#fff'
            }}
                
            >
                <div className="messageText">{data.body}</div>
                <div className="messageDate">{}</div>
            </div>
        </div>
    );
}
