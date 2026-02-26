import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { BookOpen, Video, FileText, Download } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { useState } from "react";
import { toast } from "sonner";

export function Resources() {
  const [selectedResource, setSelectedResource] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const resources = [
    {
      title: "Smart Irrigation Techniques",
      description: "Learn how to optimize water usage and improve crop yield with modern irrigation methods.",
      image: "https://images.unsplash.com/photo-1702896778944-91c12ee1c8d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBjcm9wcyUyMGZpZWxkfGVufDF8fHx8MTc3MTk5NTI4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      type: "article",
      icon: BookOpen,
      content: "Smart irrigation systems use sensors and weather data to optimize water usage. Key benefits include 30-50% water savings, improved crop yields, and reduced labor costs. Modern drip irrigation and sprinkler systems can be automated to deliver precise amounts of water based on soil moisture levels and weather forecasts."
    },
    {
      title: "Pest Management Guide",
      description: "Comprehensive guide on identifying and managing common pests using sustainable practices.",
      image: "https://images.unsplash.com/photo-1624668430039-0175a0fbf006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBoYXJ2ZXN0fGVufDF8fHx8MTc3MTk5NDYxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      type: "video",
      icon: Video,
      content: "Integrated Pest Management (IPM) combines biological, cultural, and chemical methods. Regular monitoring, crop rotation, and beneficial insects can significantly reduce pest damage. Use pesticides only when necessary and follow recommended application guidelines for safe and effective pest control."
    },
    {
      title: "Organic Farming Basics",
      description: "Everything you need to know about transitioning to organic farming methods.",
      image: "https://images.unsplash.com/photo-1680725659623-0b1f36187924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbmhvdXNlJTIwYWdyaWN1bHR1cmV8ZW58MXx8fHwxNzcxOTk1MjgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      type: "guide",
      icon: FileText,
      content: "Organic farming focuses on natural processes and biodiversity. Key principles include soil health management through composting, crop rotation, cover cropping, and avoiding synthetic fertilizers and pesticides. Certification typically takes 3 years of following organic practices."
    },
  ];

  const handleLearnMore = (resource: any) => {
    setSelectedResource(resource);
    setDialogOpen(true);
  };

  const handleDownloadApp = () => {
    toast.success("Redirecting to app store...");
  };

  const handleBookSession = () => {
    toast.success("Opening consultation booking form...");
  };

  return (
    <>
      <section id="resources" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl text-gray-900 mb-4">Educational Resources</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Access expert guides, video tutorials, and practical tips to enhance your farming knowledge.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {resources.map((resource) => {
              const Icon = resource.icon;
              return (
                <Card key={resource.title} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <ImageWithFallback
                      src={resource.image}
                      alt={resource.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow">
                      <Icon className="size-5 text-green-600" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg text-gray-900 mb-2">{resource.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{resource.description}</p>
                    <Button variant="outline" className="w-full" onClick={() => handleLearnMore(resource)}>
                      Learn More
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 bg-green-600 text-white">
              <Download className="size-10 mb-4" />
              <h3 className="text-xl mb-2">Download Mobile App</h3>
              <p className="mb-4 text-green-50">
                Get real-time updates and manage your farm on the go with our mobile application.
              </p>
              <Button variant="secondary" onClick={handleDownloadApp}>Download Now</Button>
            </Card>

            <Card className="p-6">
              <BookOpen className="size-10 text-green-600 mb-4" />
              <h3 className="text-xl text-gray-900 mb-2">Expert Consultation</h3>
              <p className="text-gray-600 mb-4">
                Connect with agricultural experts for personalized advice and support.
              </p>
              <Button variant="outline" onClick={handleBookSession}>Book Session</Button>
            </Card>
          </div>
        </div>
      </section>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedResource?.title}</DialogTitle>
            <DialogDescription>
              {selectedResource?.description}
            </DialogDescription>
          </DialogHeader>
          {selectedResource && (
            <div className="space-y-4">
              <div className="rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={selectedResource.image}
                  alt={selectedResource.title}
                  className="w-full h-64 object-cover"
                />
              </div>
              <p className="text-gray-700 leading-relaxed">{selectedResource.content}</p>
              <div className="flex gap-3">
                <Button className="flex-1 bg-green-600 hover:bg-green-700">
                  {selectedResource.type === "video" ? "Watch Video" : "Read Full Article"}
                </Button>
                <Button variant="outline" onClick={() => toast.success("Added to bookmarks!")}>
                  Bookmark
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}