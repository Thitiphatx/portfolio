import type { WorkMetadata } from '~/types/work'
import { ImageWithPreview } from '~/components/image-with-preview'
import previewImg from './assets/Preview.png'
import sequenceListImg from './assets/SequenceList.png'
import queueImg from './assets/Queue.png'
import sequenceDetailImg from './assets/SequenceDetail.png'
import segmentModelImg from './assets/SegmentModel.png'
import frameDetailImg from './assets/FrameDetail.png'
import { JSONCanvasViewer } from 'json-canvas-viewer';
import CanvasArchitecture from './assets/Architecture.canvas';
import { useEffect, useRef } from 'react'

export const metadata: WorkMetadata = {
    title: "Section6: Panoramic Semantic Segmentation Workspace",
    tags: ["Fullstack", "React.js", "FastAPI", "Computer Vision", "College"],
    description: "เครื่องมือทดลองทำ Semantic Segmentation กับภาพจาก KITTI-360 แยก API สำหรับ inference ออกจาก worker และใช้ Redis, PostgreSQL และ S3-compatible storage ประกอบระบบ",
    shortDescription: "KITTI-360 Semantic Segmentation & Inference Dashboard",
    previewImage: previewImg,
    date: "2026-11-11",
    techStack: [
        "React.js",
        "TypeScript",
        "FastAPI",
        "PyTorch",
        "SegFormer",
        "PostgreSQL",
        "Docker"
    ],
    repoUrl: "https://github.com/Thitiphatx/Panoramic-Segmentation"
}

const CmpWork = () => {
    const canvasRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        new JSONCanvasViewer({
            canvas: CanvasArchitecture,
            container: canvasRef.current,
        });
    }, [])

    return (
        <div className="space-y-12">
            {/* Architecture */}
            <section className="space-y-6">
                <h3 className="text-primary font-black uppercase italic tracking-tighter text-xl border-l-4 border-primary pl-4">Architecture</h3>
                <div className="grid grid-cols-1 gap-12 text-white/80">
                    <p>
                        ระบบแยก API สำหรับรับคำขอและให้บริการข้อมูล ออกจาก worker สำหรับประมวลผลภาพด้วย SegFormer โดยใช้ Redis จัดคิวงานและเก็บสถานะ PostgreSQL เก็บข้อมูลแอปพลิเคชัน และ Silo จัดเก็บไฟล์ผ่าน S3-compatible storage
                    </p>
                    <div ref={canvasRef} className='cursor-grab'></div>
                </div>
            </section>

            {/* Redis Queue Hash Dictionary */}
            <section className="space-y-6">
                <h3 className="text-primary font-black uppercase italic tracking-tighter text-xl border-l-4 border-primary pl-4">Redis Queue Hash Data Dictionary</h3>
                <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/30">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="border-b border-white/10 bg-white/5 text-primary uppercase text-xs tracking-wider">
                                <th className="py-3 px-4 font-black w-48">Hash field</th>
                                <th className="py-3 px-4 font-black">Description</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {[
                                { field: "status", description: "สถานะงานที่แสดงในคิว Queued, Running, Cancelling, Completed, Cancelled, Failed" },
                                { field: "type", description: "ประเภทของงาน Segment, Storage" },
                                { field: "created_at", description: "วันเวลาที่งานถูกสร้างขึ้นมา" },
                                { field: "updated_at", description: "วันเวลาที่งานมีการเปลี่ยนแปลงล่าสุด" },
                                { field: "completed", description: "จำนวนภาพที่ประมวลผลเสร็จแล้ว" },
                                { field: "total", description: "จำนวนภาพทั้งหมดของงาน" },
                                { field: "model_id", description: "โมเดล segmentation ที่เลือกใช้กับงาน" },
                                { field: "sequence_id", description: "Sequence ที่งาน segmentation กำลังประมวลผล" },
                                { field: "started_at", description: "วันเวลาที่ worker เริ่มประมวลผลงาน" },
                                { field: "current_camera", description: "กล้องของเฟรมที่ worker กำลังประมวลผล" },
                                { field: "current_frame", description: "id ภาพปัจจุบันของงาน" },
                            ].map((item) => (
                                <tr key={item.field} className="hover:bg-white/5 transition-colors">
                                    <td className="py-2.5 px-4 font-mono text-white font-semibold whitespace-nowrap">{item.field}</td>
                                    <td className="py-2.5 px-4 text-white/80">{item.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="space-y-4 text-white/80">
                    <p>API ส่งงานเข้า Redis queue และ worker จะดึงงานไปประมวลผล จากนั้นอัปเดตสถานะกับความคืบหน้าใน Redis hash เพื่อให้หน้าเว็บแสดงความคืบหน้าของงานได้</p>
                    <ImageWithPreview
                        src={queueImg}
                        alt="Job Queue Real-time Progress Panel"
                        className="rounded-lg border border-white/5 shadow-lg w-full max-w-3xl"
                    />
                </div>
            </section>

            {/* Pages */}
            <section className="space-y-6">
                <h3 className="text-primary font-black uppercase italic tracking-tighter text-xl border-l-4 border-primary pl-4">Pages</h3>

                <div className="space-y-12">
                    {/* Sequence List (Home) */}
                    <div className="space-y-6">
                        <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 md:p-6 flex items-center gap-4">
                            <div>
                                <h4 className="text-primary font-black italic uppercase text-2xl tracking-tighter">Sequence List (Home)</h4>
                                <p className="text-white/60 text-sm mt-1">เลือกชุดข้อมูล KITTI-360 เพื่อเข้าสู่หน้ารายละเอียด</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-8 text-white/80">
                            <div className="space-y-4">
                                <h5 className="text-white font-black italic uppercase flex items-center gap-2 tracking-wider">
                                    <span className="w-2 h-2 bg-primary rotate-45" />
                                    Sequence List
                                </h5>
                                <p>
                                    แสดงรายการ sequence ของ KITTI-360 ให้เลือกเปิดดูภาพและผล segmentation ของแต่ละชุดข้อมูล
                                </p>
                                <ImageWithPreview
                                    src={sequenceListImg}
                                    alt="KITTI-360 Sequence Library"
                                    className="rounded-lg border border-white/5 shadow-lg w-full max-w-4xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Sequence Detail */}
                    <div className="space-y-6">
                        <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 md:p-6 flex items-center gap-4">
                            <div>
                                <h4 className="text-primary font-black italic uppercase text-2xl tracking-tighter">Sequence Detail</h4>
                                <p className="text-white/60 text-sm mt-1">ตรวจดูภาพ ผล segmentation และข้อมูลตำแหน่งของเฟรม</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-12 text-white/80">
                            <div className="space-y-4">
                                <h5 className="text-white font-black italic uppercase flex items-center gap-2 tracking-wider">
                                    <span className="w-2 h-2 bg-primary rotate-45" />
                                    Segmentation Model &amp; Inference
                                </h5>
                                <p>
                                    เลือกโมเดล SegFormer เพื่อเริ่มงาน inference กับภาพใน sequence และติดตามสถานะการประมวลผลจากคิวงาน
                                </p>
                                <ImageWithPreview
                                    src={segmentModelImg}
                                    alt="Segmentation Model Selection Drawer"
                                    className="rounded-lg border border-white/5 shadow-lg w-full max-w-4xl"
                                />
                            </div>

                            <div className="space-y-4">
                                <h5 className="text-white font-black italic uppercase flex items-center gap-2 tracking-wider">
                                    <span className="w-2 h-2 bg-primary rotate-45" />
                                    Image &amp; Segmentation Viewer
                                </h5>
                                <p>
                                    แสดงภาพต้นฉบับควบคู่กับผล segmentation เพื่อให้ตรวจดูผลการแบ่งส่วนภาพของแต่ละเฟรมได้
                                </p>
                                <ImageWithPreview
                                    src={sequenceDetailImg}
                                    alt="Sequence Detail Image and Segmentation Viewer"
                                    className="rounded-lg border border-white/5 shadow-lg w-full max-w-4xl"
                                />
                            </div>

                            <div className="space-y-4">
                                <h5 className="text-white font-black italic uppercase flex items-center gap-2 tracking-wider">
                                    <span className="w-2 h-2 bg-primary rotate-45" />
                                    Frame Details
                                </h5>
                                <p>
                                    แสดงข้อมูลตำแหน่งและรายละเอียดของเฟรมประกอบกับผล segmentation
                                </p>
                                <ImageWithPreview
                                    src={frameDetailImg}
                                    alt="Frame Location and Segmentation Details"
                                    className="rounded-lg border border-white/5 shadow-lg w-full max-w-4xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="space-y-3">
                <h3 className="text-primary font-black uppercase italic tracking-tighter text-xl border-l-4 border-primary pl-4">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                    {metadata.techStack.map((tech, i) => (
                        <span key={i} className="px-4 py-1.5 bg-white/5 hover:bg-primary hover:text-black rounded-sm text-xs font-bold transition-all duration-300 border border-white/10 uppercase tracking-tighter cursor-default">
                            {tech}
                        </span>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default CmpWork
