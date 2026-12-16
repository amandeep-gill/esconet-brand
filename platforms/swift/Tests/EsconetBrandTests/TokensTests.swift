import XCTest
@testable import EsconetBrand

final class TokensTests: XCTestCase {
    func testTaglines() {
        XCTAssertEqual(EsconetBrand.primaryTagline, "Expertise That Speaks Through Technology.")
        XCTAssertEqual(EsconetBrand.secondaryTagline, "Precise in knowledge. Confident in communication. Credible in every claim.")
    }

    func testScales() {
        XCTAssertEqual(EsconetSpace.s4, 16)
        XCTAssertEqual(EsconetRadius.md, 4)
    }
}
