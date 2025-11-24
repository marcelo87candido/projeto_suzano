import{View, Text, Image, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function CapelaNossaSenhoraDaPiedade(){
  return(
    <View style={mascara.fundo}>
    <ScrollView vertical>
        <Text style={mascara.titulo}>Capela Nossa Senhora da Piedade: Um tesouro histórico de Suzano,
viaje no tempo e encontre a paz</Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/igreja-do-baruel1.jpeg')} style={mascara.fig1}/>
        <Text style={mascara.legenda}>Erguida em 1914, esta capela não é apenas um local de fé, mas um marco da fundação e desenvolvimento da nossa cidade. Foto: TripAdvisor</Text>
        </View>


        <Text style={mascara.texto}>Descubra a Capela Nossa Senhora da Piedade, um dos patrimônios históricos e arquitetônicos mais valiosos de Suzano. Erguida em 1914, esta capela não é apenas um local de fé, mas um marco da fundação e desenvolvimento da nossa cidade.{"\n"}
{"\n"}
O que torna este lugar especial?{"\n"}
Arquitetura Imponente: Admire o estilo que remete ao início do século XX, com seus traços clássicos e a serenidade que emana de sua estrutura preservada.{"\n"}
{"\n"}
História Viva: A capela está intimamente ligada à história da Imigração Japonesa na região e ao crescimento do antigo Distrito de Paz de Suzano. É um ponto de partida para entender a identidade local.{"\n"}
{"\n"}
Um Refúgio de Silêncio: Um local ideal para quem busca momentos de reflexão, oração e uma pausa no ritmo agitado do dia a dia.{"\n"}
{"\n"}
Ponto Turístico Essencial: Perfeita para fotos e para incluir em seu roteiro cultural pela cidade.{"\n"}
{"\n"}

        </Text>

         <View style={mascara.conteinerimg1}><Image source={require('../img/igreja-do-baruel2.jpeg')} style={mascara.fig1}/>
         </View>
        <Text style={mascara.legenda}>Foto: TripAdvisor</Text>
    </ScrollView>
    </View>
  );
}