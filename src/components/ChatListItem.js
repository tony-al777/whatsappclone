import React from "react";
import './ChatListItem.css'

export default ({onClick, active, data}) => {
    return(
        <div 
        className={`chatlistItem ${active?'active':''}`}
        onClick={onClick}
        >
            <img className="chatlistItem--avatar" src={data.image} alt=""/>
            <div className="chatlistItem--lines">
                <div className="chatlistItem--line">
                    <div className="chatlistItem--name">{data.title}</div>
                    <div className="chatlistItem--date">20:00</div>
                </div>
                <div className="chatlistItem--line">
                    <div className="chatlistItem-lastMsg">
                        <p>Opa, tudo bom?</p>
                    </div>
                </div>
            </div>
        </div>
    );
}