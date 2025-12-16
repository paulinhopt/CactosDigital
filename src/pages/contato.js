import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema } from '@/lib/schemas'

export default function Contato() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      nome: '',
      email: '',
      empresa: '',
      telefone: '',
      assunto: '',
      mensagem: ''
    }
  })

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contato.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      })
      
      if (response.ok) {
        setSubmitStatus('success')
        form.reset()
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Layout 
      title="Contato - Cactos Digital Consultoria em Transformação Digital"
      description="Entre em contato conosco para discutir seu projeto de transformação digital. Estamos prontos para ajudar sua empresa a crescer."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Entre em Contato
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Estamos prontos para conversar sobre seu projeto de transformação digital. 
              Preencha o formulário ou use nossos canais de contato.
            </p>
          </div>
        </div>
      </section>

      {/* Formulário e Informações */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulário */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Envie sua Mensagem
              </h2>
              <p className="text-muted-foreground mb-8">
                Conte-nos sobre seu projeto e como podemos ajudar sua empresa a crescer.
              </p>

              {submitStatus === 'success' && (
                <Alert className="mb-6">
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    Mensagem enviada com sucesso! Entraremos em contato em breve.
                  </AlertDescription>
                </Alert>
              )}

              {submitStatus === 'error' && (
                <Alert variant="destructive" className="mb-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Erro ao enviar mensagem. Tente novamente ou entre em contato por telefone.
                  </AlertDescription>
                </Alert>
              )}

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="nome"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome Completo *</FormLabel>
                          <FormControl>
                            <Input placeholder="Seu nome completo" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>E-mail *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="seu@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="empresa"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Empresa</FormLabel>
                          <FormControl>
                            <Input placeholder="Nome da sua empresa" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="telefone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Telefone</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="(11) 99999-9999" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="assunto"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Assunto *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione um assunto" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="consultoria">Consultoria em Transformação Digital</SelectItem>
                            <SelectItem value="diagnostico">Diagnóstico Gratuito</SelectItem>
                            <SelectItem value="implementacao">Implementação de Sistemas</SelectItem>
                            <SelectItem value="otimizacao">Otimização de Processos</SelectItem>
                            <SelectItem value="suporte">Suporte Técnico</SelectItem>
                            <SelectItem value="outros">Outros</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="mensagem"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mensagem *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Descreva seu projeto, desafios atuais e como podemos ajudar..."
                            className="min-h-[120px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={isSubmitting}
                    className="w-full"
                  >
                    {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                    <Send className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </Form>
            </div>

            {/* Informações de Contato */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Outras Formas de Contato
              </h2>
              <p className="text-muted-foreground mb-8">
                Prefere falar diretamente? Use nossos canais de contato direto.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="secondary">Resposta em 24h</Badge>
                <Badge variant="outline">Atendimento Personalizado</Badge>
                <Badge variant="outline">Consultoria Gratuita</Badge>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">E-mail</h3>
                        <p className="text-muted-foreground mb-2">contato@cactosdigital.com</p>
                        <p className="text-sm text-muted-foreground">Resposta em até 24 horas</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">Telefone</h3>
                        <p className="text-muted-foreground mb-2">+55 (11) 99999-9999</p>
                        <p className="text-sm text-muted-foreground">Segunda a sexta, 9h às 18h</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">Endereço</h3>
                        <p className="text-muted-foreground mb-2">São Paulo, SP</p>
                        <p className="text-sm text-muted-foreground">Atendimento presencial sob agendamento</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">Horário de Atendimento</h3>
                        <p className="text-muted-foreground mb-2">Segunda a Sexta: 9h às 18h</p>
                        <p className="text-sm text-muted-foreground">Sábado: 9h às 12h (apenas emergências)</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Separator className="my-8" />
              
              <div className="mt-8 p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Agende uma Consultoria Gratuita
                </h3>
                <p className="text-muted-foreground mb-4">
                  Que tal uma conversa mais estruturada? Agende uma consultoria gratuita 
                  de 30 minutos para discutir seu projeto.
                </p>
                <Button asChild className="w-full">
                  <a href="/agende">
                    Agendar Consultoria
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Rápido */}
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-muted-foreground">
              Respostas rápidas para as dúvidas mais comuns
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Quanto tempo leva para ver resultados?</AccordionTrigger>
              <AccordionContent>
                Os primeiros resultados aparecem em 30-60 dias, mas a transformação 
                completa pode levar de 3 a 12 meses, dependendo do escopo.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2">
              <AccordionTrigger>Vocês trabalham com empresas de qualquer tamanho?</AccordionTrigger>
              <AccordionContent>
                Atendemos principalmente PMEs (20-200 funcionários), mas também 
                trabalhamos com startups em escala e empresas familiares.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3">
              <AccordionTrigger>A consultoria é presencial ou remota?</AccordionTrigger>
              <AccordionContent>
                Oferecemos ambas as modalidades. A escolha depende do projeto e 
                preferência do cliente. Muitos projetos são híbridos.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-4">
              <AccordionTrigger>Qual o investimento necessário?</AccordionTrigger>
              <AccordionContent>
                O investimento varia conforme o escopo. Oferecemos diferentes 
                pacotes e modalidades de pagamento para se adequar ao orçamento.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </Layout>
  )
}
