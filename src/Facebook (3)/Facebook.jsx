import"./Fbcss.css"
function Header(){
    return(
               <div>
                <div className="header">
                        <div className="header2">
                            <h1>facebook</h1>
                                <table className="logintable">

                                    <tbody>
                                        <tr>
                                            <td>Email or Pone</td>
                                            <td>Password</td>
                                        </tr>
                                        <tr>
                                            <td><input type="text"/></td>
                                            <td><input type="password"/></td>
                                            <td><input type="button" value="Log In"/></td>
                                        </tr>
                                        <tr className="option">
                                            <td><input type="checkbox"/> Keep me logged in</td>
                                            <td>Forgot your password ?</td>
                                        </tr>
</tbody>
                        
                                    </table>
                        </div>
                  </div>
                  <div className="maincontainer">
                        <div className="innercontainer">
                            <div className="leftcontainer">
                                <img src="/mo2.png" alt="mobile"/>
                                <div className="data">
                                    <h2>Connect with friends faster,<br /> wherever you are.</h2>
                                    <br />
                                    <h3>The Facebook application is now<br />available on 2500++ phones.</h3>
                                    <br />
                                    <ul type="square">
                                        <li>Faster smoother browsing</li>
                                        <li>Works with your phone's camera and contacts</li>
                                        <li>No periodic updates - just 1 easy download</li>
                                    </ul>
                                    <br />
                                    <input type="button" value="Get the Mobile"/>
                                    <br/>
                                    <br/>
                                    <hr/>
                                </div>
                            </div>
                            <div className="rightcontainer">
                                <div className="data2">  
                                    <table>
                                        <tbody>
                                            <tr>
                                               <td><h1>Sign Up</h1></td>
                                            </tr>
                                            <tr>   
                                                <td><p>It's free and always will be.</p></td>
                                            </tr>
                                            <tr>
                                                <td colSpan="4"> <hr size="1"/>  </td>
                                            </tr>
                                            <tr>
                                                    <td className="rightspace">First Name :</td>
                                                    <td><input type="text"/></td>
                                                </tr>
                                                
                                                <tr>
                                                    <td className="rightspace">Last Name :</td>
                                                    <td><input type="text"/></td>
                                                </tr>
                                                
                                                <tr>
                                                    <td className="rightspace">Your Email :</td>
                                                    <td><input type="text"/></td>
                                                </tr>
                                                
                                                <tr>
                                                    <td className="rightspace">Re-enter Email :</td>
                                                    <td><input type="text"/></td>
                                                </tr>
                                                
                                                <tr>
                                                    <td className="rightspace">New Password:</td>
                                                    <td><input type="text"/></td>
                                                </tr>
                                                
                                                <tr>
                                                    <td className="rightspace">I am:</td>
                                                    <td><select><option>Select Sex</option></select></td>
                                                </tr>
                                        
                                                <tr>
                                                    <td className="rightspace">Birthday:</td>
                                                    <td><select><option>Month:</option></select><select><option>Day:</option></select><select><option>Year:</option></select></td>
                                                </tr>
                                        
                                                <tr>
                                                    <td></td>
                                                    <td><a style={{textDecoration: 'none'}} href="">Why do I need to provide my birthday?</a></td>
                                                </tr>
                                                <tr>
					                            	<td></td>
					                            	<td><input style={{backgroundColor: 'green', padding: '7px', color: 'white'}} type="button" value="Sign Up"/></td>
		                            			</tr>
                                                <tr></tr>
			
		                            			<tr>
						                            <td colSpan="4"><hr size="1"/></td>
					                            </tr>

                                         </tbody>
                                      </table>
                                      <div className="info">
                                            <a href="">Create a Page</a> for a celebrity, brand or business.
                                            <br/>
                                            <br/>
                                            By clicking Sign up,you agree to our <a href="">terms</a>and that you<br/>have read and understand our <a href="">data use policy,</a>including <br/>our <a href="">cookie use.</a>

                                      </div>
                                  </div>

                            </div>
                        </div>
                  </div>
                  
                         <div className="footer">
		 
                                <table>
                                    <tbody>
                                    <tr>
                                        <td>ENGLISH(US)</td>
                                        <td>ENGLISH(US)</td>
                                        <td>ENGLISH(US)</td>
                                        <td>ENGLISH(US)</td>
                                        <td>ENGLISH(US)</td>
                                        <td>ENGLISH(US)</td>
                                        <td>ENGLISH(US)</td>
                                        
                                    </tr>
                                    </tbody>
		                     </table>
                                    <hr/>
                                    <div style={{"float":"left", "color":"blue"}}>
                                        facebook © 2012 FACEBOOK 212
                                    </div>
                                    <div style={{"float":"right"}}>
                                            <table>
                                                <tbody>
                                                <tr>
                                                <td>ENGLISH(US)</td>
                                                <td>ENGLISH(US)</td>
                                                <td>ENGLISH(US)</td>
                                                <td>ENGLISH(US)</td>
                                                <td>ENGLISH(US)</td>
                                                <td>ENGLISH(US)</td>
                                                <td>ENGLISH(US)</td> 
                                                </tr>
                                                </tbody>
                                            </table>
		                  </div>
                  </div>
                </div>

    )

}
export default Header;