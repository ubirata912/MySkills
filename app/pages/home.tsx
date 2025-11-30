import { useEffect, useState } from "react";
import {FlatList, Platform, ScrollView, StyleSheet, Text, TextInput, Touchable, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../components/Button";
import { SkilCard } from "../components/SkillCard";

interface SkillData {
  id: string
  name: string 
}

export function Home(){

  const [newSkill, setNewSkill] = useState('')
  const [mySkills, setMySkills] = useState<SkillData[]>([])
  const [greetings, setGreeting] = useState('')
  //1 função, 2 dependecia
  // useEffect(() => {
  //   console.log("useEffect executado!")
  // }, [mySkills])  

  useEffect(() => {
    const currentHour = new Date().getHours()
    if (currentHour <12 ){
      setGreeting('Good morning!')
    }
    else if (currentHour >= 12 && currentHour <18){
      setGreeting('Good afternoon!')
    }
    else{
      setGreeting('Good night!')
    }
  }, [])

  function handleAddNewSkill(){
    const data = {
      id: String(new Date().getTime()),
      name: newSkill
    }
    

    // setMySkills(oldState => [...oldState, data])
    setMySkills([...mySkills,data])
  }

  function handleRemoveSkill(id: string){
    setMySkills(oldState => oldState.filter(
      skill => skill.id !== id
    ))
  }

  return(
    <SafeAreaView style={styles.container} >
   
        <Text style= {styles.title}>
            Welcome, Fabio.
          </Text>
          <Text style = {styles.greetings}>
            {greetings}
          </Text>

        <TextInput 
        style={styles.input}
        placeholder="Write a new skill"
        placeholderTextColor='#555'
        onChangeText={setNewSkill}
        />

      <Button title ='Adicionar' onPress = {handleAddNewSkill} activeOpacity={0.1}/>
      

        {/* {
          mySkills.map(skill => (
            <SkilCard key = {skill.id} skill={skill.name} activeOpacity={1}/>
          ))
        } */}

        {/* <ScrollView>
          {
            mySkills.map(skill => (
              <SkilCard key = {skill.id} skill={skill.name} activeOpacity={1}/>
            ))
          }   
        </ScrollView> */}
        <FlatList
          data={mySkills}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <SkilCard 
              key = {item.id} 
              skill={item.name}
               onPress={() =>handleRemoveSkill(item.id)} activeOpacity={1}/>
        )}
        />

        {/* <Text style ={styles.textFooter}> {newSkill}</Text>      */}
    </SafeAreaView>   
  )
}

const styles = StyleSheet.create({
  container : {
    flex: 1,
    backgroundColor: '#121015',
    paddingHorizontal: 20,
    paddingVertical: 50
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold'
  },
  input:{
    backgroundColor: '#1f1e25',
    color: '#fff',
    fontSize: 18,
    padding: Platform.OS === 'ios' ? 15:20,
    marginTop:  30,
    borderRadius: 7
  },
  greetings: {
    color: '#fff',
  },
  textFooter: {
    justifyContent: "flex-end",
    color: '#fff'
  }
})