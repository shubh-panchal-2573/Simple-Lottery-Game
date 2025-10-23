import { useState } from "react";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";

export default function Lottery({n, winCondition}) {

    let [ticket, setTicket] = useState(genTicket(n));
    let isWin = winCondition(ticket);

    let buyNewTicket = () => {
        setTicket(genTicket(n));
    }

    return (
        <div>
            <h1>Lottery Game!</h1>
            <div className="ticket">
                <Ticket ticket={ticket} />
            </div>
            <h3>{isWin && "Congratulations, You Won!"}</h3>
            <button onClick={buyNewTicket}>Buy New Ticket</button>
        </div>
    );
}