import{View, Text, Image, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function PracaCidadeDasFlores(){
  return(
    <View style={mascara.fundo}>
    <ScrollView vertical>
        <Text style={mascara.titulo}>Praça Cidade das Flores: O coração florido de Suzano</Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/pracaciddasflores_diariosuzano.jpeg')} style={mascara.fig1}/>
        <Text style={mascara.legenda}>A Praça Cidade das Flores celebra o título que a cidade ostenta: "Cidade das Flores". Foto(internet): Diário de Suzano</Text>
        </View>

        <Text style={mascara.texto}>Considerada uma das maiores praças da região do Alto Tietê, ela foi projetada para ser um ponto de modernização do centro urbano e um local de convivência com a natureza. A praça inclusive já recebeu prêmios em festivais de arquitetura, devido ao seu design e integração com o urbanismo da cidade.{"\n"} 
{"\n"}
Atrações e O que Fazer? Beleza e Fotografia: A praça é famosa por seus canteiros de flores bem cuidados, que fazem jus ao seu nome. É o local perfeito para fotos, especialmente no painel "Amo Suzano" e ao lado da escultura "Dama das Flores", que homenageia o título da cidade.{"\n"}
{"\n"}
Contemplação e Lazer: Desfrute dos espelhos d'água e fontes, que em determinados momentos do dia criam um belo "show aquático". A praça possui ampla área para caminhar e bancos para relaxar.Conectividade: Para quem precisa de internet, a praça oferece Wi-Fi gratuito através da rede "Conecta Suzano".{"\n"} 
{"\n"}
Eventos: O espaço é frequentemente utilizado para eventos culturais, apresentações de dança, e ações de cidadania promovidas pela prefeitura. O Viveiro Municipal (Anexo)Parte do complexo, o Viveiro Municipal Tomoe Uemura (Av. Senador Roberto Simonsen, 340) é um complemento imperdível para os amantes de plantas e do meio ambiente.{"\n"}
{"\n"}
Educação Ambiental: O viveiro é um refúgio de fauna e flora, oferecendo atividades de educação ambiental e, em algumas épocas, doação de mudas de flores e árvores, reforçando o projeto "Flores para Cidade das Flores".{"\n"}
{"\n"}
Orquidário e Jardim: O local conta com um orquidário e o Jardim da Paz, um espaço de contemplação, além do Play Pet, dedicado ao lazer e exercício dos animais de estimação.{"\n"}
{"\n"}
Informação, Detalhes e Endereço: R. dos Três Poderes, 2-84 - Jardim Paulista, Suzano - SP, 08675-225, próximo à Prefeitura Municipal.{"\n"}
{"\n"}
Funcionamento e Atendimento 24 horas (por ser uma praça pública).{"\n"}

    </Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/pracaciddasflores2_wanderleycosta.jpeg')} style={mascara.fig2}/>
        <Text style={mascara.legenda}>Foto(internet): Wanderley Costa</Text>
        </View>

    </ScrollView>
    </View>
  )
}