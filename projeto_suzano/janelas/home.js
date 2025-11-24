import{View, Text, Image, Button, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function Home({navigation}){
  return(
    <View style={mascara.fundo}>
    <ScrollView vertical>

        <Text style={mascara.titulohome}>Tour city Suzano</Text>
        <Button title="Parque Municipal Max Feffer" onPress={()=>navigation.navigate('MaxFeffer')} color='#000000'/>

        <Button title="Casarão da Memória" onPress={()=>navigation.navigate('CasaraodaMemoria')} color ='#03070f'/>

        <Button title="Suzano Shopping" onPress={()=>navigation.navigate('SuzanoShopping')} color = '#050d1b'/>

        <Button title="Magic City" onPress={()=>navigation.navigate('MagicCity')} color = '#001945'/>

        <Button title="Viveiro Municipal" onPress={()=>navigation.navigate('ViveiroMunicipal')} color= '#002d7c'/>

        <Button title="Blue Beach" onPress={()=>navigation.navigate('BlueBeach')} color = '#002d9c'/>

        <Button title="Capela Nossa Senhora da Piedade" onPress={()=>navigation.navigate('CapelaNossaSenhoraDaPiedade')} color = '#001945'/>

        <Button title="Praça Cidade das Flores" onPress={()=>navigation.navigate('PracaCidadeDasFlores')} color= '#050d1b'/>

        <Button title="Templo Budista Nambei" onPress={()=>navigation.navigate('TemploBudistaNambei')} color = '#03070f'/>

        <Button title="Pavilhão da Cultura Afro" onPress={()=>navigation.navigate('PavilhaoDaCulturaAfro')} color = '#000000'/>

    </ScrollView>
    </View>
  )
}