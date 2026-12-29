import './style.css'
function Cards(props){
    return(
        <>
           
        
            <div className="card">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAPWuplsBHQLLWXSNeOQFiDm33wZ1noqXn2v1Sqv8low&s=10" alt="img" />
                <h3>card {props.cardNumber}</h3>
                <p>This is card {props.cardNumber} description</p>
            </div>
        
        </>
    )
}

export default Cards