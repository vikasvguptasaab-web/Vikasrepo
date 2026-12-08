import React from 'react';
import axios from 'axios';

class Phpdata2 extends React.Component{
        consructor()
        {
            super()
            this.state={
                name:'',
                marks1:'',
                marks2:'',
                marks3:'',
                marks4:'',
                marks5:''
            }
             this.addData=this.addData.bind(this);
        }
        adddata(evt)
        {
            evt.prevenDefault();
            let f = FormData();
            f.append=('un',this.state.name);
            f.append=('m1',this.state.marks1);
            f.append=('m2',this.state.marks2);
            f.append('m3',this.state.marks3);
            f.append('m3',this.state.marks4);
            axios.post('http://localhost/php1/phpdata2.php',f);
            .then(res=>{
                alert('record inserted')
            })
            .catch(
                function(res)
            cosole.log(res)
            )

        }



}