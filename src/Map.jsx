import React from 'react';
class Map extends React.Component{
    constructor(){
        super();
        this.state={
            list:[
                {name:"abc",contact_no:"111",email:"abc@gmail.com"},
                {name:"xyz",contact_no:"222",email:"xyz@gmail.com"},
                {name:"pgr",contact_no:"333",email:"pgr@gmail.com"}

            ]
        }
    }
render(){
    return(
        <div style={{color:"green",fontSize:20,textAlign:"center"}}> 
        <h1>List with Map</h1>
        {
            this.state.list.map((item)=>
                <div>
                    <span> Name:{item.name}Email:{item.email}Contact_No:{item.contact_no}</span>
        
                </div>
        
    )
    }
    </div>
    );
}
}
export default Map;
