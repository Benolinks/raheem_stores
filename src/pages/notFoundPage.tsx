import { Link } from "react-router-dom";


interface NotFoundPageProps {
  onBackToDashboard?: () => void;
}

const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onBackToDashboard,
}) => {
  return (
    <div
      className="min-h-[calc(100vh-56px)] bg-[#F7F1E1] text-[#17201B] flex items-center justify-center p-6 sm:p-10"
      style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif", fontSize: "14px" }}
    >
      <section
        aria-label="Page not found"
        className="w-full max-w-md bg-[#FFFFFF] border border-[#E3DCC6] rounded-[10px] p-8 sm:p-10 text-center shadow-[0_2px_10px_rgba(23,32,27,0.04)]"
      >
        <p
          className="text-5xl sm:text-6xl font-normal text-[#C8932F]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          404
        </p>

        <p className="mt-4 text-[14px] text-[#17201B]">
          This page wandered off the shelf.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="min-h-[44px] px-6 py-2.5 rounded-[8px] bg-[#0F3D2E] hover:bg-[#17543F] text-[#F7F1E1] text-[16px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span aria-hidden="true">←</span>
            <Link
            to="/" 
            >
            <span>Back to Dashboard</span>
            </Link>
          </button>
        </div>

        <p
          className="mt-8 text-[12px] italic text-[#17201B]/65"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Even the best shops lose track sometimes.
        </p>
      </section>
    </div>
  );
};

export default NotFoundPage;