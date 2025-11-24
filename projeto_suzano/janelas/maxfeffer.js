import{View, Text, Image, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function MaxFeffer(){
  return(
    <View style={mascara.fundo}>
    <ScrollView vertical>
    
        <Text style={mascara.titulo}>Parque Municipal Max Feffer: O pulmão verde de Suzano!</Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/maxfeffer1_edsonjesus.jpeg')} style={mascara.fig1}/>
        <Text style={mascara.legenda}>Natureza, esporte e cultura no mesmo lugar. Foto(internet): Edson Jesus</Text>
        </View>

        <Text style={mascara.texto}>Se você busca um lugar para se exercitar, relaxar ou curtir com a família, o Parque Municipal Max Feffer é o destino certo em Suzano. Com uma vasta área verde e uma estrutura completa, é o ponto de encontro de todas as tribos da cidade.{"\n"}
{"\n"}
Destaques para o seu Roteiro:{"\n"}
Lazer e Bem-Estar: Pistas de caminhada e ciclismo bem cuidadas, ideais para o seu treino diário ou um passeio tranquilo.{"\n"}
{"\n"}
Acqua Play: A fonte interativa com jatos d'água e luzes coloridas é a atração favorita da criançada, proporcionando diversão refrescante e segura nos dias quentes!{"\n"}
{"\n"}
Esportes Radicais: O parque abriga o Suzano Skate Park, uma das maiores pistas de skate da América Latina, um verdadeiro point para quem curte manobras radicais.{"\n"}
{"\n"}
Complexo de Eventos: É casa da moderna Arena Suzano e do Pavilhão da Cultura Afro-Brasileira Zumbi dos Palmares, sendo palco constante de grandes shows, feiras e eventos esportivos.{"\n"}
{"\n"}
Estrutura Completa: O local conta com playgrounds, quadras poliesportivas, quiosques, bebedouros e estacionamento, garantindo todo o conforto para o seu passeio.{"\n"}
{"\n"}
Horário de Funcionamento: Aberto diariamente, geralmente das 6h às 18h. (Verifique a programação em feriados e para eventos especiais, pois o horário pode ser estendido!)
    </Text>
        <View style={mascara.conteinerimg1}><Image source={require('../img/maxfeffer2_diariodesuzano.jpg')} style={mascara.fig3}/>
        <Text style={mascara.legenda}>Foto(internet): Diário de Suzano</Text>
        </View>

    </ScrollView>    
    </View>
  )
}