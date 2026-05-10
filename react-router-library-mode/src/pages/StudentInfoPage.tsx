import { useParams } from "react-router"

//Dynamic route
function StudentInfoPage() {

     const params =  useParams();

  return (
    //php မှာဆို get[id] ပေါ့။ =?id //ပြီရင် database ထဲကဆွဲထုတ်ပြမယ်။
    <div>Student Name - {params.name}</div>
  )
}

export default StudentInfoPage