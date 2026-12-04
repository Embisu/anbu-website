import type { L10n } from "./site";

/**
 * Answer-first content for the service pages that already receive search queries:
 * a direct answer under the hero, one comparison table, an FAQ (also emitted as
 * FAQPage JSON-LD) and the case studies that fit the page. Facts about ANBU's work
 * must match what projects.ts says.
 */
export type ServiceAnswer = {
  question: L10n;
  answer: L10n;
  tableTitle: L10n;
  headers: L10n[];
  rows: L10n[][];
  faqs: { q: L10n; a: L10n }[];
  projects: string[];
};

const l = (vi: string, en: string): L10n => ({ vi, en });

export const serviceAnswers: Record<string, ServiceAnswer> = {
  "esports-gaming-marketing-sea": {
    question: l(
      "Công ty esports marketing và KOL game tại Đông Nam Á làm gì?",
      "What does an esports marketing and gaming KOL company do in Southeast Asia?"
    ),
    answer: l(
      "Đưa game đến đúng cộng đồng người chơi ở từng thị trường: chọn KOL và streamer hợp thể loại, triển khai livestream, PR ra mắt, hoạt động cộng đồng hoặc giải đấu, rồi đo từ lượt tiếp cận đến lượt cài đặt và giữ chân. ANBU có trụ sở tại Huế (Việt Nam) và xây dựng chiến lược creator cho Việt Nam, Thái Lan và khu vực Đông Nam Á.",
      "It puts a game in front of the right player communities, market by market: choosing gaming KOLs and streamers who fit the genre, running livestreams, launch PR and community or tournament activity, then measuring from reach through to installs and retention. ANBU is based in Hue, Vietnam, and builds creator strategy for Vietnam, Thailand and wider Southeast Asia."
    ),
    tableTitle: l("Chọn hoạt động theo mục tiêu", "Which activity fits which goal"),
    headers: [l("Mục tiêu", "Goal"), l("Hoạt động phù hợp", "Activity"), l("Nên đo", "What to measure")],
    rows: [
      [
        l("Giới thiệu game mới", "Introduce a new game"),
        l("Nội dung KOL game, giải đấu do creator dẫn dắt", "Gaming KOL content, creator-led tournament"),
        l("Reach, tỷ lệ xem, lượt cài đặt qua link theo dõi", "Reach, view rate, installs via tracking links"),
      ],
      [
        l("Tạo tiếng vang ngày ra mắt", "Make noise at launch"),
        l("PR ra mắt và livestream", "Launch PR and livestreams"),
        l("Bài đăng báo, người xem cùng lúc, lượt cài đặt", "Coverage, concurrent viewers, installs"),
      ],
      [
        l("Kiểm tra nhu cầu thi đấu", "Test demand for competition"),
        l("Giải đấu cộng đồng", "Community tournament"),
        l("Số đội đăng ký, tỷ lệ hoàn thành, đội quay lại", "Team sign-ups, completion rate, returning teams"),
      ],
      [
        l("Duy trì cộng đồng đã ổn định", "Sustain an established community"),
        l("Giải đấu chính thức theo mùa", "Official seasonal league"),
        l("Người xem, người chơi quay lại, retention D7/D30", "Viewership, returning players, D7/D30 retention"),
      ],
    ],
    faqs: [
      {
        q: l("ANBU hỗ trợ những thị trường nào ở Đông Nam Á?", "Which Southeast Asian markets does ANBU cover?"),
        a: l(
          "Chiến lược creator được xây cho Việt Nam, Thái Lan và khu vực Đông Nam Á. Một dự án khu vực đã triển khai là influencer marketing cho Summoners War (Com2uS) tại Đông Nam Á và Brazil.",
          "Creator strategy is built for Vietnam, Thailand and wider Southeast Asia. One regional project is influencer marketing for Summoners War (Com2uS) across Southeast Asia and Brazil."
        ),
      },
      {
        q: l("Esports marketing khác gì với booking KOL game?", "How is esports marketing different from booking gaming KOLs?"),
        a: l(
          "Esports marketing xoay quanh thi đấu: giải đấu, showmatch, đội và tuyển thủ. Booking KOL game xoay quanh nội dung của creator như livestream, hướng dẫn, review. Hai phần có thể kết hợp, ví dụ một giải đấu do creator tham gia.",
          "Esports marketing centres on competition: tournaments, showmatches, teams and pro players. Gaming KOL booking centres on creator content such as livestreams, guides and reviews. The two can be combined, for example in a tournament that creators play in."
        ),
      },
      {
        q: l("Game mới có cần tổ chức giải đấu riêng không?", "Does a new game need its own tournament?"),
        a: l(
          "Không nhất thiết. Nên bắt đầu từ nội dung creator hoặc giải đấu cộng đồng để kiểm tra người chơi có muốn thi đấu không. Giải đấu chính thức phù hợp khi cộng đồng đã đủ lớn và có nguồn lực vận hành lâu dài.",
          "Not necessarily. Start with creator content or a community tournament to check whether players actually want to compete. An official league fits once the community is large enough and there are resources to run it over time."
        ),
      },
      {
        q: l("Hiệu quả chiến dịch được đo bằng gì?", "How is a campaign measured?"),
        a: l(
          "Theo mục tiêu đã chốt: reach và engagement cho nhận biết; link theo dõi, mã quà tặng và dữ liệu trong game cho lượt cài đặt, kích hoạt và retention.",
          "By the agreed goal: reach and engagement for awareness; tracking links, gift codes and in-game data for installs, activation and retention."
        ),
      },
      {
        q: l("Cần gửi gì để nhận đề xuất?", "What should we send to get a proposal?"),
        a: l(
          "Thể loại và nền tảng của game, thị trường mục tiêu, thời điểm ra mắt, mục tiêu chính và khoảng ngân sách dự kiến.",
          "The game's genre and platform, target markets, launch timing, main goal and an indicative budget range."
        ),
      },
    ],
    projects: ["summoners-war-revival", "summoners-war-chronicles", "onmyoji-arena"],
  },
  "influencer-marketing": {
    question: l(
      "Influencer marketing cho game tại Việt Nam gồm những gì?",
      "What does gaming influencer marketing in Vietnam involve?"
    ),
    answer: l(
      "Chọn KOL, KOC và streamer có người xem đúng thể loại game, giao cho mỗi nhóm một vai trò rõ ràng, viết brief, quản lý booking và lịch đăng, rồi báo cáo từ lượt xem đến hành động như cài đặt hoặc đăng ký trước. ANBU làm đầu mối cho toàn bộ chuỗi này.",
      "Choosing KOLs, KOCs and streamers whose viewers fit the game's genre, giving each group a clear role, writing briefs, managing bookings and publishing schedules, then reporting from views through to actions such as installs or pre-registrations. ANBU runs this chain as a single point of contact."
    ),
    tableTitle: l("Mỗi nhóm creator làm một việc", "Each creator group has its own job"),
    headers: [l("Nhóm creator", "Creator group"), l("Vai trò chính", "Main role"), l("Nên đo", "What to measure")],
    rows: [
      [
        l("Người nổi tiếng, KOL lớn", "Celebrities and large KOLs"),
        l("Tạo nhận biết rộng", "Broad awareness"),
        l("Reach, lượt xem, thảo luận", "Reach, views, conversation"),
      ],
      [
        l("KOL game, streamer", "Gaming KOLs and streamers"),
        l("Cho thấy gameplay thật", "Show real gameplay"),
        l("Thời gian xem, người xem livestream, lượt cài đặt", "Watch time, livestream viewers, installs"),
      ],
      [
        l("Micro creator", "Micro creators"),
        l("Tạo độ tin cậy trong cộng đồng ngách", "Build trust in niche communities"),
        l("Engagement, chi phí mỗi lượt cài đặt", "Engagement, cost per install"),
      ],
      [
        l("KOC, cộng đồng", "KOCs and communities"),
        l("Review, nội dung người dùng", "Reviews and user-generated content"),
        l("Số nội dung, bình luận, người chơi quay lại", "Content volume, comments, returning players"),
      ],
    ],
    faqs: [
      {
        q: l("KOL và KOC khác nhau thế nào?", "What is the difference between a KOL and a KOC?"),
        a: l(
          "KOL là người có sức ảnh hưởng và lượng theo dõi trong một lĩnh vực, thường dùng để tạo nhận biết. KOC là người tiêu dùng có tiếng nói, thiên về trải nghiệm và đánh giá thật.",
          "A KOL has influence and a following in a field and is often used for awareness. A KOC is a consumer whose opinion carries weight, focused on hands-on experience and honest reviews."
        ),
      },
      {
        q: l("ANBU chọn creator cho game theo tiêu chí nào?", "How does ANBU choose creators for a game?"),
        a: l(
          "Xét thể loại game họ thường chơi, tệp người xem, nền tảng, định dạng nội dung mạnh và vai trò cần đảm nhận trong chiến dịch, không chỉ số lượt theo dõi.",
          "By the genres they usually play, their audience, platform, strongest content format and the role needed in the campaign, not follower count alone."
        ),
      },
      {
        q: l("ANBU đã làm chiến dịch KOL nào cho game?", "Which game KOL campaigns has ANBU run?"),
        a: l(
          "Ví dụ: truyền thông ra mắt MU Vinh Dự, trong đó video KOL đạt hơn 10 triệu lượt xem trong 3 tháng; chuỗi livestream và nội dung creator cho Summoners War: Chronicles với 6 KOL và kênh hợp tác.",
          "Examples: launch marketing for MU Vinh Dự, where KOL videos passed 10 million views in three months; and a livestream and creator series for Summoners War: Chronicles with six creators and channels."
        ),
      },
      {
        q: l("Chi phí booking KOL game phụ thuộc vào đâu?", "What affects the cost of booking gaming KOLs?"),
        a: l(
          "Quy mô và số lượng creator, định dạng nội dung, số bài đăng, quyền sử dụng lại nội dung và số thị trường triển khai.",
          "The size and number of creators, content format, number of posts, content usage rights and the number of markets."
        ),
      },
    ],
    projects: ["mu-vinh-du-game", "summoners-war-chronicles", "momo-influencer"],
  },
};
