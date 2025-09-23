import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, ExternalLink } from "lucide-react";

const Location = () => {
  const locations = [
    {
      id: 1,
      name: "Praça Castelo Branco",
      city: "Itamaraju - Bahia",
      mapUrl: "https://maps.app.goo.gl/Ym22bL7yegXDmjft8",
      address: "Praça Castelo Branco, Itamaraju - BA"
    },
    {
      id: 2,
      name: "BR367",
      city: "Eunápolis - Bahia",
      mapUrl: "https://maps.app.goo.gl/t6TTHNYBEvSHmFkYA",
      address: "BR367, Eunápolis - BA"
    },
    {
      id: 3,
      name: "BR101",
      city: "Eunápolis - Bahia", 
      mapUrl: "https://maps.app.goo.gl/uqXMPmpHWarUi8nq7",
      address: "BR101, Eunápolis - BA"
    }
  ];

  const handleViewMap = (mapUrl: string) => {
    window.open(mapUrl, "_blank");
  };

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="text-brand-green">Localizações</span> <span className="text-brand-cyan">Estratégicas</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Nossos painéis estão posicionados em pontos de alto fluxo nas principais rodovias e centros urbanos, 
            garantindo máxima visibilidade para sua marca.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {locations.map((location) => (
            <Card key={location.id} className="bg-card/50 border-brand-green/20 overflow-hidden group hover:border-brand-green/40 transition-all duration-300">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="bg-brand-green/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                    <MapPin className="w-8 h-8 text-brand-green" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">{location.name}</h3>
                    <p className="text-sm text-brand-cyan">{location.city}</p>
                  </div>
                  <div className="bg-gradient-to-r from-brand-green/10 to-brand-cyan/10 p-4 rounded-lg border border-brand-green/20">
                    <p className="text-sm text-foreground font-medium mb-3">
                      {location.address}
                    </p>
                    <Button 
                      variant="outline-brand" 
                      size="sm"
                      onClick={() => handleViewMap(location.mapUrl)}
                      className="w-full"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Ver no Mapa
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-brand-green/10 to-brand-cyan/10 p-8 rounded-lg border border-brand-green/20 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-brand-green">Cobertura Estratégica</h3>
            <p className="text-muted-foreground mb-6">
              Com painéis em Itamaraju e Eunápolis, cobrimos as principais rotas de tráfego da região, 
              garantindo que sua mensagem alcance o máximo de pessoas possível.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-brand-green/10 p-3 rounded-lg inline-flex mb-2">
                  <MapPin className="w-6 h-6 text-brand-green" />
                </div>
                <h4 className="font-semibold text-brand-green">Localização Premium</h4>
                <p className="text-sm text-muted-foreground">Pontos de alto fluxo</p>
              </div>
              <div className="text-center">
                <div className="bg-brand-cyan/10 p-3 rounded-lg inline-flex mb-2">
                  <Navigation className="w-6 h-6 text-brand-cyan" />
                </div>
                <h4 className="font-semibold text-brand-cyan">Alto Fluxo</h4>
                <p className="text-sm text-muted-foreground">Milhares de visualizações diárias</p>
              </div>
              <div className="text-center">
                <div className="bg-brand-green/10 p-3 rounded-lg inline-flex mb-2">
                  <ExternalLink className="w-6 h-6 text-brand-green" />
                </div>
                <h4 className="font-semibold text-brand-green">Fácil Acesso</h4>
                <p className="text-sm text-muted-foreground">Pontos de referência conhecidos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;