import{
  BsFillEmojiHeartEyesFill,
  BsFillEmojiSmileFill,
  BsFillEmojiNeutralFill,
  BsFillEmojiFrownFill,
} from 'react-icons/bs'

import './ThanksForm.css'

const emojiData = {
  unsatisfied: <BsFillEmojiFrownFill/>,
  neutral: <BsFillEmojiNeutralFill/>,
  satisfied: <BsFillEmojiSmileFill/>,
  very_satisfied: <BsFillEmojiHeartEyesFill/>
}

export default function ThanksForm({name, comment, checked}) {
  return (
    <div className='thanks_container'>
      <h2>Falta pouco...</h2>
      <p>A sua opinião é muito importante, em breve você receberá um cupom de 10% de desconto para a sua próxima compra.</p>
      <p>Para concluir a avaliação, clique no botão de Enviar abaixo.</p>
      <h3>Aqui está o resumo da sua avaliação,<span>{name}</span>:</h3>
      <div className="resultado">
        <p className="review_data review">
        Satisfação com o produto: {emojiData[checked]}
      </p>
      <p className="review_data comment">
        Comentário:
         <span>{comment}</span>
      </p>
      </div>    
    </div>
  )
}
