import React from 'react';
import axios from 'axios';

class Phpdata extends React.Component{
    constructor()
    {
         super();
        // this.state={
        //     name:'',
        //     email:''
        // }
        this.addData=this.addData.bind(this);

    }
    addData(evt)
    {
        evt.preventDefault();
        let f =new FormData();
        f.append('un',this.state.name);
        f.append('em',this.state.email);
        axios.post('http://localhost/php1/phpdata.php',f)
        .then(res=>{
                alert(res.data.d)
        })
        .catch(function(res){
            console.log(res)
        });
    }
    render(){           
        return(
            <div>
                <center>
                    <form>
                    Enter Name : <input type="text" onChange={(e) => this.setState({name:e.target.value})}/>
                    <br/><br/>
                    Enter Email :<input type="email" onChange={(e) => this.setState({email : e.target.value})}/>
                    <br/><br/>
                    <button type="submit" onClick={this.addData}>Add</button>
                    </form>
                </center>
            </div>
        )
    };

}
export default Phpdata;