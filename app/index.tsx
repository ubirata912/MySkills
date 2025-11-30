import { StatusBar } from "react-native";
import { Home } from "./pages/home";

export default function Index(){
  return (
    <>
    <StatusBar barStyle='light-content'/>
    <Home/>
    </>
  )
}