import{
  BsFillEmojiHeartEyesFill,
  BsFillEmojiSmileFill,
  BsFillEmojiNeutralFill,
  BsFillEmojiFrownFill,
} from 'react-icons/bs'

import './ReviewForm.css'

export default function ReviewForm({checked, setChecked, comment, setComment}) {
  return (
    <div className='review_form'>
      <div className="form_control score_container">
        <label className='radio_container'>
          <input 
          type="radio" 
          value="unsatisfied" 
          name='review'
          required 
          checked={checked == "unsatisfied"}
          onChange={(e) => setChecked(e.target.value)}
          />
          <BsFillEmojiFrownFill/>
          <p>Insatisfeito</p>
        </label>
      </div>

      <div className="form_control score_container">
        <label className='radio_container'>
          <input 
            type="radio" 
            value="neutral" 
            name='review'
            checked={checked == "neutral"}
            onChange={(e) => setChecked(e.target.value)}
            required 
            />
          <BsFillEmojiNeutralFill/>
          <p>Poderia ser melhor</p>
        </label>
      </div>

      <div className="form_control score_container">
        <label className='radio_container'>
          <input 
            type="radio" 
            value="satisfied" 
            name='review' 
            required 
            checked={checked == "satisfied"}
            onChange={(e) => setChecked(e.target.value)}
          />
          <BsFillEmojiSmileFill/>
          <p>Satisfeito</p>
        </label>
      </div>

      <div className="form_control score_container">
        <label className='radio_container'>
          <input 
            type="radio" 
            value="very_satisfied" 
            name='review' 
            checked={checked == "very_satisfied"}
            onChange={(e) => setChecked(e.target.value)}
            required 
            // checked={data.review === "very_satisfied"}
            // onChange={(e) => updateFieldHandler("review", e.target.value)}
          />
          <BsFillEmojiHeartEyesFill/>
          <p>Muito satisfeito</p>
        </label>
      </div>

      <div className="form_control">
        <label htmlFor="comment">Comentário:</label>
        <textarea 
        name="comment" 
        id="comment" 
        placeholder='Conte como foi a sua experiência com o produto...' 
        required
        value={comment || ""}
        onChange={(e) => setComment(e.target.value)}
        ></textarea>
      </div>
    </div>
  )
}
