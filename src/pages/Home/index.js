import {Header} from '../../components/Header'
import background from '../../assets/background.png'
import ItemList from '../../components/ItemList'
import './styles.css'
import { useState } from 'react'

function App() {

    const [user, setUser] = useState('')
    const [curretUser, setCurrentUser] = useState(null)
    const [repos, setRepos] = useState(null)

    const handleGetData = async () => {
        const userData = await fetch(`https://api.github.com/users/${user}`)
        const newUser = await userData.json()

        if(newUser.name){
            const {avatar_url, name, bio, login} = newUser
            setCurrentUser({avatar_url, name, bio, login})

            const reposData = await fetch(`https://api.github.com/users/${user}/repos`)
            const newRepos = await reposData.json()

            if(newRepos.length){
                setRepos(newRepos)
            }
        }

        console.log(newUser)
    }

    return (
        <div className="App">
            <Header/>
            <div className='conteudo'>
                <img src={background} className='background' alt="background app" />
                <div className='info'>
                    <div>
                        <input 
                            value={user} 
                            onChange={event => setUser(event.target.value)}
                            type="text" 
                            name='usuario' 
                            placeholder='@username' 
                        />
                        <button onClick={handleGetData}>Buscar</button>
                    </div>
                    {curretUser?.name ? (
                        <>
                            <div className='perfil'>
                                <img 
                                    src={curretUser.avatar_url} 
                                    className='profile' 
                                    alt='Imagem de perfil'
                                />
                                <div>
                                    <h3>{curretUser.name}</h3>
                                    <span>@{curretUser.login}</span>
                                    <p>{curretUser.bio}</p>
                                </div>
                            </div>
                            <hr />
                        </>
                    ) : null}
                    {repos?.length ? (
                        <div>
                            <h4 className='repositorio'>Repositórios</h4>
                            {repos.map(repo => (
                                <ItemList title={repo.name} description={repo.description}></ItemList>
                            ))}
                        </div>
                    ) : null}
                    
                </div>
            </div>
        </div>
    );
}

export default App;
