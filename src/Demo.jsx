import react,{Component} from 'react';

/*
const Demo =({name}) =>{
    var myStyle = {
        fontSize: 30,
        color:'#FF0000'
    }
    return(
        <div style = {myStyle}>
            <h1>{name}</h1>
            <p>this is paragraph</p>
        </div>
    )
}
    
*/
/*
function Demo(props)
{
    return(
        <div>
            <h1>Good job {props.name}</h1>
            <p>this is paragraph</p>
        </div>
    )
}*/
    class Demo extends Component{
        render(){
            return(
                <div>
                    <h1>Good Job{this.props.name}</h1>
                    <p>this is paragraph</p>
                    </div>
            )
        
        }
    }

        export default Demo;