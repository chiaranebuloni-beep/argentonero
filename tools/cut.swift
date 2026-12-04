import Foundation
import Vision
import CoreImage
import AppKit

// uso: cut <input> <output.png>  -> PNG con trasparenza (soggetto scontornato)
let args = CommandLine.arguments
guard args.count >= 3 else { print("uso: cut in out"); exit(1) }
let inURL = URL(fileURLWithPath: args[1])
let outURL = URL(fileURLWithPath: args[2])

guard let ciIn = CIImage(contentsOf: inURL) else { print("no image"); exit(2) }
let handler = VNImageRequestHandler(ciImage: ciIn, options: [:])
let req = VNGenerateForegroundInstanceMaskRequest()
do {
    try handler.perform([req])
    guard let obs = req.results?.first else { print("NOMASK"); exit(3) }
    let buf = try obs.generateMaskedImage(ofInstances: obs.allInstances, from: handler, croppedToInstancesExtent: false)
    let out = CIImage(cvPixelBuffer: buf)
    let ctx = CIContext()
    try ctx.writePNGRepresentation(of: out, to: outURL, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
    print("OK")
} catch {
    print("ERR \(error)")
    exit(4)
}
