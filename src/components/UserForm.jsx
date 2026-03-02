export default function UserForm({name, setName, email, setEmail}) {
  return (
    <div>
      <div className="form_control">
        <label htmlFor="name">Nome:</label>
        <input 
          type="text" 
          name='name'
          id='name'
          placeholder='Digite o seu nome'
          value={name || ""}
          onChange={(e)=>setName(e.target.value)}
          required
        />
      </div>
      <div className="form_control">
        <label htmlFor="email">E-mail:</label>
        <input 
          type="email" 
          name='email'
          id='email'
          placeholder='Digite o seu e-mail'
          // value={data.email || ""}
          // onChange={(e) => updateFieldHandler("email", e.target.value)}
          value={email || ""}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />
      </div>
    </div>
  )
}
