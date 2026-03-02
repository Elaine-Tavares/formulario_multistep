import {LuUser, LuStar, LuSendHorizontal} from "react-icons/lu";

import './Steps.css'

export default function Steps({currentStep}) {
  return (
    <div className='steps'>
        <div className="step active">
            <LuUser/>
            <p>Identificação</p>
        </div>
         <div className={`step ${currentStep >=1 ? "active" : ""}`}>
            <LuStar />
            <p>Avaliação</p>
        </div>
         <div className={`step ${currentStep ==2 ? "active" : ""}`}>
            <LuSendHorizontal/>
            <p>Envio</p>
        </div>
    </div>
    
  )

}
