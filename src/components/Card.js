import { useState } from 'react';
import data from '../data.json'
export default function Card() {

    const [count, setcount] = useState(0)

    console.log(data);

    

    function previousbtn() {
        setcount(count - 1)
    }
    function Submit() {
        setcount(count + 1)
    }

    return (
        <>

            <div class="card" style={{ width: "38rem" }}>

                <div class="card-body">
                    <h5 class="card-title">{data[count].question}</h5>
                    {
                        data[count].options.map((value, index) => {
                            return (
                                <p> <input type='radio' name='options'></input>  {value}</p>
                            )

                        })
                    }
                    {/* <p class="card-text">{question.options}</p> */}
                   
                    <button className='btn btn-primary ms-2' onClick={previousbtn}>Previous</button>
                    <button className='btn btn-primary ms-2' onClick={Submit}>Submit</button>
                </div>
            </div>
        </>
    )
}