// Redbutton Renderer for Figma Make
// This file defines how the Redbutton component renders in Figma

class RedbuttonRenderer {
  constructor() {
    this.designSystem = null;
  }

  async loadDesignSystem() {
    if (!this.designSystem) {
      const response = await fetch('https://yourusername.github.io/redbutton-design-system/design-system.json');
      this.designSystem = await response.json();
    }
    return this.designSystem;
  }

  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16) / 255,
      g: parseInt(result[2], 16) / 255,
      b: parseInt(result[3], 16) / 255
    } : { r: 0, g: 0, b: 0 };
  }

  async render(props) {
    const { variant = 'primary', size = 'medium', text = 'Button', disabled = false } = props;
    
    // Load design system data
    const designSystem = await this.loadDesignSystem();
    const redbutton = designSystem.components.Redbutton;
    const variantData = redbutton.variants[variant];
    const sizeData = redbutton.sizes[size];
    
    // Create the button frame
    const buttonFrame = figma.createFrame();
    buttonFrame.name = `Redbutton ${variant} ${size}`;
    
    // Set dimensions
    buttonFrame.resize(parseInt(sizeData.minWidth), parseInt(sizeData.height));
    
    // Set background color
    const bgColor = disabled ? variantData.properties.backgroundColorDisabled : variantData.properties.backgroundColor;
    const color = this.hexToRgb(bgColor);
    buttonFrame.fills = [{
      type: 'SOLID',
      color: { r: color.r, g: color.g, b: color.b }
    }];
    
    // Set border radius
    buttonFrame.cornerRadius = parseInt(variantData.properties.borderRadius);
    
    // Set border for secondary variant
    if (variant === 'secondary') {
      const borderColor = disabled ? variantData.properties.borderColorDisabled : variantData.properties.borderColor;
      const borderRgb = this.hexToRgb(borderColor);
      buttonFrame.strokes = [{
        type: 'SOLID',
        color: { r: borderRgb.r, g: borderRgb.g, b: borderRgb.b }
      }];
      buttonFrame.strokeWeight = parseInt(variantData.properties.borderWidth);
    }
    
    // Create text node
    const textNode = figma.createText();
    textNode.characters = text;
    
    // Load Inter font
    await figma.loadFontAsync({ family: "Inter", style: "SemiBold" });
    textNode.fontName = { family: "Inter", style: "SemiBold" };
    textNode.fontSize = parseInt(sizeData.fontSize);
    
    // Set text color
    const textColor = disabled ? variantData.properties.textColorDisabled : variantData.properties.textColor;
    const textRgb = this.hexToRgb(textColor);
    textNode.fills = [{
      type: 'SOLID',
      color: { r: textRgb.r, g: textRgb.g, b: textRgb.b }
    }];
    
    // Center text in button
    textNode.x = (buttonFrame.width - textNode.width) / 2;
    textNode.y = (buttonFrame.height - textNode.height) / 2;
    
    buttonFrame.appendChild(textNode);
    
    // Add component properties for Figma Make
    buttonFrame.setPluginData('redbutton-variant', variant);
    buttonFrame.setPluginData('redbutton-size', size);
    buttonFrame.setPluginData('redbutton-text', text);
    buttonFrame.setPluginData('redbutton-disabled', disabled.toString());
    
    return buttonFrame;
  }
}

// Export for Figma Make
window.RedbuttonRenderer = RedbuttonRenderer;
