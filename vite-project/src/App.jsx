
import './App.css'
import Header from './Components/Header'
import Content from './Components/Content'

import mount from "./assets/MountFuji.jpg"
import locate from "./assets/location.svg"
import opera from "./assets/OperaHouse.webp"
import ford from "./assets/Iford.jpg"



function App() {


  return (
    <>
      <Header />
      <Content img={mount} locate={locate} country="Japan" city="Mount Fuji" date="12 Jan, 2021 - 24 Jan, 2021" text="Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists." href="https://www.fujisan-climb.jp/en/index.html"/>
      <Content img={opera} locate={locate} country="Australia" city="Sydney Opera House" date="27 May, 2021 - 8 Jun, 2021" text="The Sydney Opera House is a multi-venue performing arts centre in Sydney. Located on the banks of the Sydney Harbour, it is often regarded as one of the 20th century's most famous and distinctive buildings." href="https://www.sydneyoperahouse.com/"/>
      <Content img={ford} locate={locate}  country="Norway" city="Geirangerfjord" date="01 Oct, 2021 - 18 Nov, 2021" text="The Geiranger Fjord is a fjord in the Sunmore region of More og Romsdai country, Norway. It is located entirely in the Stranda Muncipality." href="https://www.fjordnorway.com/en/inspiration/experience-the-geirangerfjord"/>
      

    </>
  )
}

export default App
