'use client';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function FAQSection() {
    const faqs = [
        {
            question: 'Mức giảm trừ gia cảnh mới thay đổi như thế nào?',
            answer:
                'Theo dự thảo luật mới từ 01/07/2026, mức giảm trừ cho bản thân người nộp thuế dự kiến tăng từ 11 triệu đồng/tháng lên 15,5 triệu đồng/tháng. Mức giảm trừ cho người phụ thuộc cũng tăng từ 4,4 triệu đồng/tháng lên 6,2 triệu đồng/tháng. Điều này giúp giảm thuế cho người lao động có kiến thức thuế cơ bản và nhập trung bình.',
        },
        {
            question: 'Tại sao thuế lĩnh của tôi tăng khi áp dụng luật mới?',
            answer:
                'Với mức giảm trừ tăng cao và biểu thuế lũy tiến được điều chỉnh, hầu hết người lao động sẽ được hưởng lợi từ quy định mới. Tuy nhiên, trong một số trường hợp đặc biệt (thu nhập rất cao hoặc cấu trúc lương phức tạp), kết quả có thể khác nhau. Bạn nên tham khảo chuyên gia thuế để được tư vấn cụ thể.',
        },
        {
            question: 'Biểu thuế 7 bậc có được giữ nguyên không?',
            answer:
                'Không. Dự thảo luật mới đề xuất giảm từ 7 bậc thuế xuống còn 5 bậc để đơn giản hóa việc tính thuế. Các mức thuế suất cũng được điều chỉnh: 5%, 10%, 20%, 30%, và 35%, với ngưỡng áp dụng được mở rộng hơn so với quy định hiện hành.',
        },
        {
            question: 'Khi nào luật thuế mới có hiệu lực?',
            answer:
                'Dự kiến luật thuế thu nhập cá nhân mới sẽ có hiệu lực từ ngày 01/07/2026. Tuy nhiên, đây vẫn là dự thảo và có thể có những thay đổi trong quá trình thảo luận và phê duyệt tại Quốc hội.',
        },
        {
            question: 'Công cụ này tính toán có chính xác không?',
            answer:
                'Công cụ này được xây dựng dựa trên dự thảo luật và các quy định hiện hành về thuế TNCN. Kết quả tính toán chỉ mang tính chất tham khảo. Để có kết quả chính xác nhất, bạn nên tham khảo ý kiến của cơ quan thuế hoặc chuyên gia tư vấn thuế.',
        },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-xl">Giải đáp thắc mắc về Luật Thuế 2026</CardTitle>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-left font-semibold hover:text-green-600">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );
}
