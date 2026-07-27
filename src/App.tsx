// import { useState } from 'react'
import './App.css'
import {useState} from "react";

function App() {
  // const [count, setCount] = useState(0)
    const  [ text ,setText ] = useState("")


  return (
    <>
      <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
      />
      <div>
        <div>{}</div>
      </div>

      <button onClick={ () => getTable(text) } >
          get table
      </button>
    </>
  )
}

function  getTable (raw_text :string) {
    const list = raw_text.split('\n').map(line => line.split('\t'))


    const max_length_list: number[] = [] ;

    const all_row = list.length
    const all_col = list[0].length




    for (let i = 0; i < all_col; i++) {
        let temp_max = 0 ;
        for (let j = 0; j < all_row ; j++) {
            if ( list[j][i].length > temp_max ) temp_max = list[j][i].length
        }
        max_length_list.push(temp_max)
    }



    const string_out = list.map( (line) => {

        let index = 0  ;

        const newLine  = line.map( (cell) => {
            return cell + " ".repeat( max_length_list[index++] - cell.length )  ;
        } )

        return newLine.join(' | ')
    } ).join('\n')

    console.log(string_out)
}

export default App


