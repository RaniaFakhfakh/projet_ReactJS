import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AddArticle() {
    const navigate = useNavigate(); 

    const [nom, setNom] = useState(""); 
    const [marque, setMarque] = useState("");  
    const [qte, setQte] = useState("");
    const [prix, setPrix] = useState("");  
    const [image, setImage] = useState(""); 

    const handleSubmit = (e) => { 
        e.preventDefault(); 

        const newProduct = { 
            nom,  
            marque,   
            qte,
            prix,  
            image
        }; 

        // Faire l'add dans la BD 
        axios.post("http://localhost:3001/produits", newProduct) 
        .then(res => {   
            console.log(res); 
            navigate("/articles"); 
        })    
        .catch(error => { 
            console.log(error); 
            alert("Erreur ! Insertion non effectuée"); 
        }); 
    }; 

    return (
        <>
            <div className="container" style={{ marginTop: '20px', maxWidth: '600px' }}> 
                <h2 style={{ color: '#d5006d', fontWeight: 'bold' }}>Ajout d'un produit</h2> 
                <form onSubmit={handleSubmit}> 
                    <div className="grid gap-3"> 
                        <div className="col-sm-12 p-2"> 
                            <input 
                                className="form-control" 
                                placeholder="Nom" 
                                type="text" 
                                value={nom} 
                                onChange={e => setNom(e.target.value)} 
                                required 
                                style={{ borderRadius: '20px', borderColor: '#ff4081' }} 
                            /> 
                        </div>  
                        <div className="col-sm-12 p-2"> 
                            <input 
                                className="form-control" 
                                placeholder="Marque" 
                                type="text" 
                                value={marque} 
                                onChange={e => setMarque(e.target.value)} 
                                required 
                                style={{ borderRadius: '20px', borderColor: '#ff4081' }} 
                            /> 
                        </div>
                        <div className="col-sm-12 p-2"> 
                            <input 
                                className="form-control" 
                                placeholder="Quantité" 
                                type="number" 
                                value={qte} 
                                onChange={e => setQte(e.target.value)} 
                                required 
                                style={{ borderRadius: '20px', borderColor: '#ff4081' }} 
                            /> 
                        </div> 
                        <div className="col-sm-12 p-2"> 
                            <input 
                                className="form-control" 
                                placeholder="Prix" 
                                type="number" 
                                value={prix} 
                                onChange={e => setPrix(e.target.value)} 
                                required 
                                style={{ borderRadius: '20px', borderColor: '#ff4081' }} 
                            /> 
                        </div>   
                        <div className="col-sm-12 p-2"> 
                            <input 
                                className="form-control" 
                                placeholder="Image" 
                                type="text" 
                                value={image} 
                                onChange={e => setImage(e.target.value)} 
                                required 
                                style={{ borderRadius: '20px', borderColor: '#ff4081' }} 
                            /> 
                        </div>     
                        <div className="text-center"> 
                            {image && <img src={image} alt="" width="70" style={{ borderRadius: '10px' }} />} 
                        </div>  
                        <div className="text-center mt-3"> 
                            <button 
                                className="btn" 
                                style={{ 
                                    backgroundColor: '#ff4081', 
                                    color: 'white', 
                                    borderRadius: '20px', 
                                    border: 'none', 
                                    padding: '10px 20px', 
                                    fontWeight: 'bold' 
                                }} 
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#d5006d'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ff4081'}
                            >
                                Valider
                            </button> 
                        </div>   
                    </div> 
                </form> 
            </div> 
        </>
    );
}

export default AddArticle;
