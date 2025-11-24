import {NavigationContainer} from
'@react-navigation/native';
//esse é o href, o caminho para fazer o ligamento entre as outras
import {createNativeStackNavigator} from
'@react-navigation/native-stack';

import Home from './janelas/home';
import MaxFeffer from './janelas/maxfeffer';
import CasaraodaMemoria from './janelas/casaraodamemoria';
import SuzanoShopping from './janelas/suzanoshopping';
import MagicCity from './janelas/magiccity';
import ViveiroMunicipal from './janelas/viveiromunicipal';
import BlueBeach from './janelas/bluebeach';
import CapelaNossaSenhoraDaPiedade from './janelas/capelanossasenhoradapiedade';
import PracaCidadeDasFlores from './janelas/pracacidadedasflores';
import TemploBudistaNambei from './janelas/templobudistanambei';
import PavilhaoDaCulturaAfro from './janelas/pavilhaodaculturaafro';

const Telas = createNativeStackNavigator();

export default function App(){
  return(
    <NavigationContainer>
      <Telas.Navigator initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor:"#870d0d",          
        },
        headerTintColor:"#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        }
      }}>
          <Telas.Screen name="Home" component={Home}/>
          <Telas.Screen name="MaxFeffer" component={MaxFeffer}/>
          <Telas.Screen name="CasaraodaMemoria" component={CasaraodaMemoria}/>
          <Telas.Screen name="SuzanoShopping" component={SuzanoShopping}/>
          <Telas.Screen name="MagicCity" component={MagicCity}/>
          <Telas.Screen name="ViveiroMunicipal" component={ViveiroMunicipal}/>
          <Telas.Screen name="BlueBeach" component={BlueBeach}/>
          <Telas.Screen name="CapelaNossaSenhoraDaPiedade" component={CapelaNossaSenhoraDaPiedade}/>
          <Telas.Screen name="PracaCidadeDasFlores" component={PracaCidadeDasFlores}/>
          <Telas.Screen name="TemploBudistaNambei" component={TemploBudistaNambei}/>
          <Telas.Screen name="PavilhaoDaCulturaAfro" component={PavilhaoDaCulturaAfro}/>         

      </Telas.Navigator>
    </NavigationContainer>
  )

}