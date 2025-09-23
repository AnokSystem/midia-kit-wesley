import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import outdoor1 from "@/assets/outdoor-1.png";
import outdoor2 from "@/assets/outdoor-2.png";
import outdoor3 from "@/assets/outdoor-3.png";
import panel1 from "@/assets/panel-1.jpg";
import panel2 from "@/assets/panel-2.jpg";
import panel3 from "@/assets/panel-3.jpg";
import panel4 from "@/assets/panel-4.jpg";
import panel5 from "@/assets/panel-5.jpg";

export default function Gallery() {
  const panels = [
    {
      id: 1,
      image: outdoor1,
      alt: "Painel LED - Vista Principal"
    },
    {
      id: 2,
      image: outdoor2,
      alt: "Painel LED - Vista Lateral"
    },
    {
      id: 3,
      image: outdoor3,
      alt: "Painel LED - Vista Frontal"
    },
    {
      id: 4,
      image: panel1,
      alt: "Painel LED - Eletricol Eletrificação Rural"
    },
    {
      id: 5,
      image: panel2,
      alt: "Painel LED - Rasmoto - Mês do Motociclista"
    },
    {
      id: 6,
      image: panel3,
      alt: "Painel LED - Eletricol Energia Solar"
    },
    {
      id: 7,
      image: panel4,
      alt: "Painel LED - Grupo Checon Heineken"
    },
    {
      id: 8,
      image: panel5,
      alt: "Painel LED - Nordeste Dia a Dia"
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-brand-green text-brand-green">
            Nossos Painéis
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-brand-green to-brand-cyan bg-clip-text text-transparent">
            Galeria dos Painéis LED
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Conheça nossos painéis de LED em diferentes ângulos e localizações estratégicas
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel className="w-full">
            <CarouselContent>
              {panels.map((panel) => (
                <CarouselItem key={panel.id}>
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src={panel.image}
                      alt={panel.alt}
                      className="w-full h-96 md:h-[600px] object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 bg-background/80 backdrop-blur-sm border-brand-green/20 hover:bg-brand-green hover:text-white" />
            <CarouselNext className="right-4 bg-background/80 backdrop-blur-sm border-brand-green/20 hover:bg-brand-green hover:text-white" />
          </Carousel>
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-6">
            Quer ver seu projeto aqui também?
          </p>
          <a 
            href="https://wa.me/5573981582910?text=Olá! Gostaria de fazer um orçamento para um projeto de comunicação visual."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-green to-green-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-brand-green/25 transition-all duration-300 hover:scale-105"
          >
            Solicitar Orçamento
          </a>
        </div>
      </div>
    </section>
  );
}