import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { MessageCircle, Users, HelpCircle, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Community() {
  const [expandedDiscussion, setExpandedDiscussion] = useState<number | null>(null);

  const discussions = [
    {
      user: "Rajesh Kumar",
      topic: "Best practices for wheat cultivation in winter season",
      replies: 23,
      time: "2 hours ago",
      preview: "I've been farming wheat for 15 years, and I'd like to share some insights on winter cultivation..."
    },
    {
      user: "Priya Sharma",
      topic: "How to deal with waterlogging in rice fields?",
      replies: 15,
      time: "5 hours ago",
      preview: "My rice fields have been experiencing waterlogging issues. Looking for sustainable drainage solutions..."
    },
    {
      user: "Amit Patel",
      topic: "Organic fertilizer recommendations for vegetables",
      replies: 31,
      time: "1 day ago",
      preview: "Transitioning to organic farming and need advice on the best natural fertilizers for vegetable crops..."
    },
  ];

  const handleCallSupport = () => {
    toast.success("Initiating call to support team...");
  };

  const handleLiveChat = () => {
    toast.success("Opening live chat window...");
  };

  const handleViewDiscussions = () => {
    toast.success("Loading community forum...");
  };

  return (
    <section id="community" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl text-gray-900 mb-4">Community & Support</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of farmers sharing knowledge and helping each other succeed.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <Users className="size-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl text-gray-900 mb-2">10,000+</h3>
            <p className="text-gray-600">Active Community Members</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <MessageCircle className="size-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl text-gray-900 mb-2">5,000+</h3>
            <p className="text-gray-600">Discussions & Topics</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <HelpCircle className="size-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl text-gray-900 mb-2">24/7</h3>
            <p className="text-gray-600">Expert Support Available</p>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-6">
            <h3 className="text-xl text-gray-900 mb-4">Recent Discussions</h3>
            <div className="space-y-4">
              {discussions.map((discussion, index) => (
                <div key={index} className="pb-4 border-b border-gray-200 last:border-0">
                  <button
                    onClick={() => setExpandedDiscussion(expandedDiscussion === index ? null : index)}
                    className="w-full text-left"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="text-gray-900 mb-1 hover:text-green-600 transition-colors">{discussion.topic}</h4>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>{discussion.user}</span>
                          <span>•</span>
                          <span>{discussion.replies} replies</span>
                          <span>•</span>
                          <span>{discussion.time}</span>
                        </div>
                      </div>
                    </div>
                    {expandedDiscussion === index && (
                      <p className="text-sm text-gray-600 mt-2">{discussion.preview}</p>
                    )}
                  </button>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" onClick={handleViewDiscussions}>
              View All Discussions
            </Button>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-600 to-green-700 text-white">
            <Phone className="size-12 mb-4" />
            <h3 className="text-2xl mb-3">Need Immediate Help?</h3>
            <p className="text-green-50 mb-6">
              Our support team is available 24/7 to assist you with any questions or concerns about your farming operations.
            </p>
            <div className="space-y-3">
              <Button variant="secondary" className="w-full" onClick={handleCallSupport}>
                Call Support: 1800-XXX-XXXX
              </Button>
              <Button variant="outline" className="w-full text-white border-white hover:bg-white/10" onClick={handleLiveChat}>
                Start Live Chat
              </Button>
            </div>
            <div className="mt-6 pt-6 border-t border-green-500">
              <p className="text-sm text-green-50">
                Average response time: <span className="font-semibold">Under 5 minutes</span>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}