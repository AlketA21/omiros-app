import { MessageCircle } from "lucide-react";
import { ChatBot } from "@/components/ChatBot";
import { PageContainer, PageHeader } from "@/components/PageHeader";

export default function ChatPage() {
  return (
    <PageContainer>
      <PageHeader
        icon={MessageCircle}
        title="AI Chat Coach"
        description="Ask OMIROS AI anything about fitness, nutrition, and recovery."
        accent="from-fuchsia-500 to-rose-600"
      />
      <ChatBot />
    </PageContainer>
  );
}
