import{View, Text, Image, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function TemploBudistaNambei(){
  return(
    <View style={mascara.fundo}>
    <ScrollView>
        <Text style={mascara.titulo}>Templo Budista Nambei Jomyoji: A cultura japonesa em Suzano</Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/templobudista1.jpeg')} style={mascara.fig3}/>
        <Text style={mascara.legenda}>Frequentemente citado como uma das "sete maravilhas" da cidade, o Templo Budista Nambei Shingonshu Daigozan Jomyoji é um dos patrimônios históricos e culturais mais importantes de Suzano. Foto(internet): TripAdvisor</Text>
        </View>

        <Text style={mascara.texto}>O templo representa um pedaço autêntico do Japão no Brasil, sendo um importante centro de difusão da religião Budista Shingon e da cultura japonesa na América Latina.{"\n"}
        {"\n"}
        História e Arquitetura - Inauguração: O templo foi inaugurado oficialmente em 1966, após um longo mutirão de construção iniciado na década de 60 pelo monge Teizan (Sadao Nishioka) e seus seguidores.{"\n"}
        {"\n"}
        Construção Única: Sua arquitetura é tipicamente japonesa. Uma característica notável é que a estrutura do templo principal foi erguida com encaixes de madeira, sem o uso de pregos, uma técnica tradicional milenar.{"\n"}  
        {"\n"}
        Portão Imponente: A entrada é marcada pelo portão "San-mon", guardado por dois Santos Protetores ("Niosam") com cerca de 2 metros de altura, esculpidos em madeira.{"\n"}
        {"\n"}
        Santo Principal: No altar do Templo principal, está a imagem de adoração de Fudomyo, com aproximadamente 3 metros de altura, esculpida em um único tronco de madeira.{"\n"}
        {"\n"}
        Destaques Culturais e Espirituais Sanguendô: O complexo conta com o Sanguendô (Três Capelinhas), construídas em reverência ao Santo da Água (Seiryu Gonguem), ao Santo Protetor das pessoas e do trânsito (Godairiki) e ao Santo da Saúde (Juntei Kannon).{"\n"}
        {"\n"}
        Símbolo de Tolerância: Uma história notável e muito comentada é a presença de uma imagem de Nossa Senhora Aparecida dentro do santuário, colocada lá em um gesto de gratidão e respeito à fé católica, simbolizando a tolerância religiosa e a convivência harmoniosa.{"\n"}
        {"\n"}
        Eventos: O templo costuma receber mais de 20 mil visitantes por ano e é palco de festivais anuais, como o que ocorre no primeiro sábado de dezembro, com venda de alimentos e apresentações artísticas.{"\n"}
        {"\n"}
        Informações para Visitação: Templo Budista Nambei Shingonshu Daigozan Jomyoji{"\n"}
        Endereço: Estr. dos Fernandes, 1927 - Parque Santa Rosa, Suzano - SP, 08664-005{"\n"}
        Horário: Todos os dias 07h00 às 17h00{"\n"}
        Websitehttps://www.templojomyoji.org.br{"\n"}
        {"\n"} 
        Atenção à Visitação: É sempre recomendável entrar em contato com o templo (através do site ou telefone) antes da visita, pois as regras de acesso podem variar, especialmente em relação a restrições sanitárias ou eventos internos.{"\n"}

    </Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/templobudista2_g1.jpeg')} style={mascara.fig1}/> 
        <Text style={mascara.legenda}>Foto(internet): Portal G1</Text>   
        </View>    

    </ScrollView>
    </View>
  )
}