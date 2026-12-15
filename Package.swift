// swift-tools-version:5.9
// GENERATED FILE: DO NOT EDIT. Source: brand/ (run `npm run generate`).
import PackageDescription

let package = Package(
    name: "EsconetBrand",
    platforms: [.iOS(.v15), .macOS(.v12), .tvOS(.v15), .watchOS(.v8)],
    products: [.library(name: "EsconetBrand", targets: ["EsconetBrand"])],
    targets: [
        .target(
            name: "EsconetBrand",
            path: "platforms/swift/Sources/EsconetBrand",
            resources: [.process("Resources")]
        ),
        .testTarget(name: "EsconetBrandTests", dependencies: ["EsconetBrand"], path: "platforms/swift/Tests/EsconetBrandTests"),
    ]
)
