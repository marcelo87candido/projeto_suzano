import{View, Text, Image, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function MagicCity(){
  return(
    <View style={mascara.fundo}>
    <ScrollView vertical>
        <Text style={mascara.titulo}>Magic City: A cidade mágica da diversão em Suzano!</Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/magic1.jpeg')} style={mascara.fig1}/>
        <Text style={mascara.legenda}>Localizado em Suzano, ele oferece diversão completa o ano inteiro, com opções para quem busca adrenalina e para quem só quer relaxar. Foto:internet</Text>
        </View>

        <Text style={mascara.texto}>O Magic City é o complexo de lazer perfeito para a sua família, um dos maiores parques aquáticos do estado! Localizado em Suzano, ele oferece diversão completa o ano inteiro, com opções para quem busca adrenalina e para quem só quer relaxar.{"\n"}
{"\n"}
Atrações Imperdíveis:{"\n"}
Adrenalina na Água: Enfrente o radical Maverik (toboágua com mais de 18 metros de altura!) e deslize nos toboáguas do Nitro-X.{"\n"}
{"\n"}
Piscina de Ondas: Sinta-se na praia na enorme piscina que simula as ondas do mar, ideal para todas as idades.{"\n"}

Hot Spring e Oásis: Relaxe nas piscinas e ofurôs com águas aquecidas e climatizadas, perfeitas para um dia de descanso, mesmo fora do verão.{"\n"}
{"\n"}
Área Kids: Piscinas rasas, balde gigante (Baldão) e a Oceânica com escorregadores temáticos, garantindo a alegria da criançada.{"\n"}
{"\n"}
Complexo de Hospedagem: Estenda a diversão e hospede-se na pousada do complexo, garantindo acesso estendido a áreas exclusivas.{"\n"}
{"\n"}
Dica Pro: Compre seu ingresso com antecedência pela internet para garantir os melhores preços e evitar filas! O parque geralmente funciona das 10h às 17h (consulte o calendário oficial antes de ir).{"\n"}   
{"\n"}

      </Text>
        <View style={mascara.conteinerimg1}><Image source={require('../img/magic2.jpeg')} style={mascara.fig3}/>
        <Text style={mascara.legenda}>Foto:internet</Text>
        </View>

    </ScrollView>    
    </View>

  )
}